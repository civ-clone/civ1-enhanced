import AIClient from '@civ-clone/core-ai-client/AIClient';
import Client from '@civ-clone/core-client/Client';
import ClientRegistry from '@civ-clone/core-client/ClientRegistry';
import { ENHANCED, TALKS_BEFORE_AN_EMPTY_CITY } from '../RuleSets';
import { Game } from '@civ-clone/core-game';
import { Air, Land, Naval } from '@civ-clone/civ1-unit/Types';
import { Peace } from '@civ-clone/library-diplomacy/Declarations';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import { TALKS_BEFORE_AN_EMPTY_CITY_RULE } from '../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import getRules from '../Rules/Unit/meets';
import loadGame from './lib/loadGame';
import playersMet from '@civ-clone/library-diplomacy/lib/playersMet';

class ComputerClient extends AIClient {
  async takeTurn(): Promise<void> {}
}

type Square = { city?: Player; units?: Player[] };

// Who a unit of the first player's meets beside the squares given, under this package's rule alone: `mover` and
//  `owner` say who plays the unit's player and the city's, and `atPeace` whether the two have a treaty.
const met = ({
  squares,
  mover = 'computer',
  owner = 'person',
  atPeace = false,
  kind = 'land',
  atSea = false,
}: {
  squares: (unit: Player, other: Player) => Square[];
  mover?: 'computer' | 'person';
  owner?: 'computer' | 'person';
  atPeace?: boolean;
  kind?: 'land' | 'air' | 'sea';
  atSea?: boolean;
}): { met: Player[]; other: Player } => {
  const rules = new RuleRegistry(),
    clients = new ClientRegistry(),
    player = new Player(rules),
    other = new Player(rules),
    client = (who: 'computer' | 'person', of: Player): Client =>
      who === 'person' ? new Client(of) : new ComputerClient(of),
    neighbours = squares(player, other),
    game = {
      cities: {
        getByTile: (tile: Square) =>
          tile.city ? { player: () => tile.city } : null,
      },
      clients,
      interactions: {
        getByPlayers: () =>
          atPeace
            ? [
                Object.assign(Object.create(Peace.prototype), {
                  active: () => true,
                }),
              ]
            : [],
      },
      units: {
        getByTile: (tile: Square) =>
          (tile.units ?? []).map((of) => ({ player: () => of })),
      },
    } as unknown as Game,
    unit = Object.assign(
      Object.create({ land: Land, air: Air, sea: Naval }[kind].prototype),
      {
        player: () => player,
        tile: () => ({ getNeighbours: () => neighbours, isLand: () => !atSea }),
      }
    ) as Unit;

  clients.register(client(mover, player), client(owner, other));
  rules.register(...getRules(game));

  return { met: playersMet(unit, game.units, rules), other };
};

describe('talks before an empty city (civ-clone/web-renderer#733)', (): void => {
  it('is one rule, with the id the set holds, and nothing superseded', (): void => {
    const set = loadGame([]).ruleSets.get(TALKS_BEFORE_AN_EMPTY_CITY)!;

    expect(TALKS_BEFORE_AN_EMPTY_CITY).to.equal(
      'civ1-enhanced:talks-before-an-empty-city'
    );
    expect(set.memberIds()).to.eql([TALKS_BEFORE_AN_EMPTY_CITY_RULE]);
    expect(set.supersedes()).to.eql([]);
  });

  it('should be on to start with, and off when it or all of Civ1 Enhanced is unticked', (): void => {
    const game = loadGame([]),
      enabled = (): boolean =>
        game.rules.getById(TALKS_BEFORE_AN_EMPTY_CITY_RULE)!.enabled();

    expect(game.ruleSets.state(TALKS_BEFORE_AN_EMPTY_CITY)).to.equal('on');
    expect(enabled()).true;

    game.ruleSets.set(TALKS_BEFORE_AN_EMPTY_CITY, false);

    expect(enabled()).false;

    game.ruleSets.set(TALKS_BEFORE_AN_EMPTY_CITY, true);
    game.ruleSets.set(ENHANCED, false);

    expect(enabled()).false;
  });

  it("should have a computer player's land unit beside a person's empty city meet the person", (): void => {
    const { met: players, other } = met({
      squares: (unit, person) => [{ city: person }, {}],
    });

    expect(players.length).to.equal(1);
    expect(players[0] === other).true;
  });

  it("should have a person's land unit beside a computer player's empty city meet its owner", (): void => {
    const { met: players, other } = met({
      squares: (unit, computer) => [{ city: computer }],
      mover: 'person',
      owner: 'computer',
    });

    expect(players.length).to.equal(1);
    expect(players[0] === other).true;
  });

  it('should add nobody for a city with a unit in it: its owner is met as any unit’s is, once', (): void => {
    const { met: players, other } = met({
      squares: (unit, person) => [{ city: person, units: [person] }],
    });

    expect(players.length).to.equal(1);
    expect(players[0] === other).true;
  });

  it('should itself name nobody for a city with a unit in it, whoever is met through the unit', (): void => {
    const rules = new RuleRegistry(),
      clients = new ClientRegistry(),
      player = new Player(rules),
      person = new Player(rules),
      // A city of the person's, and whether anyone stands in it.
      named = (defended: boolean): number =>
        getRules({
          cities: { getByTile: () => ({ player: () => person }) },
          clients,
          interactions: { getByPlayers: () => [] },
          units: { getByTile: () => (defended ? [{}] : []) },
        } as unknown as Game)[0].process(
          Object.assign(Object.create(Land.prototype), {
            player: () => player,
            tile: () => ({ getNeighbours: () => [{}], isLand: () => true }),
          }) as Unit
        ).length;

    clients.register(new ComputerClient(player), new Client(person));

    expect(named(false)).to.equal(1);
    expect(named(true)).to.equal(0);
  });

  it('should meet nobody beside the unit’s own empty city', (): void => {
    expect(met({ squares: (unit) => [{ city: unit }] }).met.length).to.equal(0);
  });

  it('should meet nobody between two computer players, as v474.05 has it', (): void => {
    expect(
      met({
        squares: (unit, computer) => [{ city: computer }],
        owner: 'computer',
      }).met.length
    ).to.equal(0);
  });

  it('should meet nobody while the two are at peace', (): void => {
    expect(
      met({ squares: (unit, person) => [{ city: person }], atPeace: true }).met
        .length
    ).to.equal(0);
  });

  it('should have a ship at sea, or a land unit carried past at sea, meet the owner (civ-clone/web-renderer#1917)', (): void => {
    const { met: players, other } = met({
      squares: (unit, person) => [{ city: person }],
      kind: 'sea',
      atSea: true,
    });

    expect(players.length).to.equal(1);
    expect(players[0] === other).true;
    expect(
      met({ squares: (unit, person) => [{ city: person }], atSea: true }).met
        .length
    ).to.equal(1);
  });

  it('should have an aircraft meet the owner (civ-clone/web-renderer#1917)', (): void => {
    expect(
      met({ squares: (unit, person) => [{ city: person }], kind: 'air' }).met
        .length
    ).to.equal(1);
  });
});
