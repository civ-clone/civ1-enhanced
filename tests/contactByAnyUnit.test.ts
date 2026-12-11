import { CONTACT_BY_ANY_UNIT, ENHANCED } from '../RuleSets';
import { CONTACT_BY_ANY_UNIT_RULE } from '../RuleIds';
import { CONTACT_ON_LAND_RULE } from '@civ-clone/civ1-diplomacy/RuleIds';
import { Game } from '@civ-clone/core-game';
import MakesContact from '@civ-clone/civ1-diplomacy/Rules/Unit/MakesContact';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import getRules from '../Rules/Unit/makesContact';
import loadGame from './lib/loadGame';

type Square = { city?: Player; units?: Player[] };

// Who a unit of `player`'s makes contact with beside `squares`, under this package's rule alone. The rule asks nothing
//  of the unit itself, so it stands in for a ship, an aircraft or a land unit alike.
const contacts = (
  squares: (player: Player, other: Player) => Square[]
): { contacts: Player[]; player: Player; other: Player } => {
  const rules = new RuleRegistry(),
    player = new Player(rules),
    other = new Player(rules),
    neighbours = squares(player, other),
    game = {
      cities: {
        getByTile: (tile: Square) =>
          tile.city ? { player: () => tile.city } : null,
      },
      units: {
        getByTile: (tile: Square) =>
          (tile.units ?? []).map((of) => ({ player: () => of })),
      },
    } as unknown as Game,
    unit = Object.assign(Object.create(Unit.prototype), {
      player: () => player,
      tile: () => ({ getNeighbours: () => neighbours }),
    }) as Unit;

  rules.register(...getRules(game));

  return {
    contacts: rules.process(MakesContact, unit).flat(),
    player,
    other,
  };
};

describe('contact by any unit (civ-clone/web-renderer#1811)', (): void => {
  it('is one rule, with the id the set holds, in the place of civ1-diplomacy’s', (): void => {
    const set = loadGame([]).ruleSets.get(CONTACT_BY_ANY_UNIT)!;

    expect(CONTACT_BY_ANY_UNIT).to.equal('civ1-enhanced:contact-by-any-unit');
    expect(set.memberIds()).to.eql([CONTACT_BY_ANY_UNIT_RULE]);
    expect(set.supersedes()).to.eql([CONTACT_ON_LAND_RULE]);
  });

  it('should be on to start with, and give way to v474.05’s when it or all of Civ1 Enhanced is unticked', (): void => {
    const game = loadGame(['civ1-diplomacy']),
      enabled = (): [boolean, boolean] => [
        game.rules.getById(CONTACT_BY_ANY_UNIT_RULE)!.enabled(),
        game.rules.getById(CONTACT_ON_LAND_RULE)!.enabled(),
      ];

    expect(game.ruleSets.state(CONTACT_BY_ANY_UNIT)).to.equal('on');
    expect(enabled()).to.eql([true, false]);

    game.ruleSets.set(CONTACT_BY_ANY_UNIT, false);

    expect(enabled()).to.eql([false, true]);

    game.ruleSets.set(CONTACT_BY_ANY_UNIT, true);
    game.ruleSets.set(ENHANCED, false);

    expect(enabled()).to.eql([false, true]);
  });

  it('should have any unit make contact with the owner of a unit beside it', (): void => {
    const { contacts: players, other } = contacts((player, other) => [
      { units: [other] },
      {},
    ]);

    expect(players).to.have.length(1);
    expect(players[0] === other).true;
  });

  it('should have any unit make contact with the owner of a city beside it, an empty one included', (): void => {
    const { contacts: players, other } = contacts((player, other) => [
      { city: other },
    ]);

    expect(players).to.have.length(1);
    expect(players[0] === other).true;
  });

  it('should name nobody for the unit’s own units and cities', (): void => {
    const { contacts: players } = contacts((player) => [
      { city: player, units: [player] },
      { units: [player] },
    ]);

    expect(players).to.eql([]);
  });
});
