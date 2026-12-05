import {
  Colossus,
  DarwinsVoyage,
  GreatLibrary,
  Lighthouse,
  MagellansExpedition,
} from '@civ-clone/civ1-wonder/Wonders';
import { COASTAL_WONDERS, ENHANCED } from '../RuleSets';
import loadGame, { buildWorld } from './lib/loadGame';
import AvailableCityBuildItemsRegistry from '@civ-clone/core-city-build/AvailableCityBuildItemsRegistry';
import Build from '@civ-clone/core-city-build/Rules/Build';
import Buildable from '@civ-clone/core-city-build/Buildable';
import { COASTAL_WONDER_RULES } from '../RuleIds';
import City from '@civ-clone/core-city/City';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import { Game } from '@civ-clone/core-game/Game';
import { IConstructor } from '@civ-clone/core-registry/Registry';
import { Ocean } from '@civ-clone/civ1-world/Terrains';
import Player from '@civ-clone/core-player/Player';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
import Requirement from '@civ-clone/core-requirement/Requirement';
import Tile from '@civ-clone/core-world/Tile';
import { coastalCity } from '@civ-clone/civ1-unit/Requirements';
import { coastalWonderSites } from '../Requirements';
import { expect } from 'chai';

// civ-clone/web-renderer#847: the Wonders of the sea are only built in a coastal city while `COASTAL_WONDERS` is on.
//  Not a Civ1 rule, but on to start with (Dom, 2026-12-05).
const seaWonders: [IConstructor, string][] = [
  [Colossus, COASTAL_WONDER_RULES.Colossus],
  [Lighthouse, COASTAL_WONDER_RULES.Lighthouse],
  [MagellansExpedition, COASTAL_WONDER_RULES.MagellansExpedition],
  [DarwinsVoyage, COASTAL_WONDER_RULES.DarwinsVoyage],
];

// A city's square in a world of Grassland, with Ocean to its north when it's `coastal`.
const square = async (game: Game, coastal: boolean): Promise<Tile> => {
  const world = await buildWorld(game),
    tile = world.get(2, 2);

  if (coastal) {
    tile.getNeighbour('n').setTerrain(new Ocean());
  }

  return tile;
};

// The coastal rules that run for `Wonder` in a city on `tile`, by id, and whether the city may build it by them. The
//  rest of what a Wonder needs (its advance) is not asked here.
const site = (
  game: Game,
  tile: Tile,
  Wonder: IConstructor
): { running: (string | null)[]; allowed: boolean } => {
  // Only the square is read: a city of its own would bring in what every other package does when one is founded.
  const city = { tile: (): Tile => tile } as unknown as City,
    rules = game.rules
      .get(Build)
      .filter((rule: Build): boolean =>
        (rule.id() ?? '').includes('/coastal-wonder/')
      )
      .filter((rule: Build): boolean => rule.validate(city, Wonder));

  return {
    running: rules.map((rule: Build) => rule.id()),
    allowed: rules.every((rule: Build): boolean =>
      rule.process(city, Wonder).validate()
    ),
  };
};

// The ids of the rules refusing `Wonder` in a city on `tile`, whose player knows nothing.
const refusedBy = (
  game: Game,
  tile: Tile,
  Wonder: IConstructor
): (string | null)[] => {
  const player = new Player(game.rules),
    city = {
      player: (): Player => player,
      tile: (): Tile => tile,
    } as unknown as City,
    available = new AvailableCityBuildItemsRegistry();

  game.playerResearch.register(
    new PlayerResearch(player, game.advances, game.rules)
  );
  available.register(Wonder as unknown as typeof Buildable);

  return new CityBuild(city, available, game.rules)
    .unavailable()
    .filter(({ item }) => item === (Wonder as unknown))
    .flatMap(({ refusedBy }) => refusedBy);
};

describe('coastal Wonders (civ-clone/web-renderer#847)', (): void => {
  it('should be on to start with, beneath the enhanced rules', (): void => {
    const game = loadGame();

    expect(COASTAL_WONDERS).to.equal('civ1-enhanced:coastal-wonders');
    expect(game.ruleSets.state(COASTAL_WONDERS)).to.equal('on');
    expect(game.ruleSets.get(ENHANCED)!.memberIds()).to.include(
      COASTAL_WONDERS
    );
    expect(game.ruleSets.get(COASTAL_WONDERS)!.supersedes()).to.eql([]);
  });

  seaWonders.forEach(([Wonder, id]): void => {
    describe(Wonder.name, (): void => {
      it('should be refused inland', async (): Promise<void> => {
        const game = loadGame();

        expect(site(game, await square(game, false), Wonder)).to.eql({
          running: [id],
          allowed: false,
        });
      });

      it('should be allowed on the coast', async (): Promise<void> => {
        const game = loadGame();

        expect(site(game, await square(game, true), Wonder)).to.eql({
          running: [id],
          allowed: true,
        });
      });

      it('should be allowed inland with the set switched off, as v474.05', async (): Promise<void> => {
        const game = loadGame();

        game.ruleSets.set(COASTAL_WONDERS, false);

        expect(site(game, await square(game, false), Wonder)).to.eql({
          running: [],
          allowed: true,
        });
      });

      it('should be named as the reason inland, by an entry in force, and not on the coast', async (): Promise<void> => {
        const game = loadGame();

        expect(refusedBy(game, await square(game, false), Wonder)).to.include(
          id
        );
        expect(game.requirements.getById(id)).not.null;
        expect(game.rules.getById(id)!.enabled()).true;
        expect(
          refusedBy(game, await square(game, true), Wonder)
        ).not.to.include(id);

        game.ruleSets.set(COASTAL_WONDERS, false);

        expect(game.rules.getById(id)!.enabled()).false;
      });
    });
  });

  it('should leave other Wonders alone inland', async (): Promise<void> => {
    const game = loadGame();

    expect(site(game, await square(game, false), GreatLibrary)).to.eql({
      running: [],
      allowed: true,
    });
    expect(
      refusedBy(game, await square(game, false), GreatLibrary).filter(
        (id: string | null): boolean => id!.includes('/coastal-wonder/')
      )
    ).to.eql([]);
  });

  it('should describe each rule as needing a coastal city, for the civilopedia', (): void => {
    const game = loadGame();

    expect(
      coastalWonderSites.map((entry: Requirement) => [
        entry.id,
        entry.subject,
        entry.relation,
        entry.targets,
        entry.range,
      ])
    ).to.eql(
      seaWonders.map(([Wonder, id]) => [
        id,
        Wonder,
        'requires',
        [coastalCity],
        'city',
      ])
    );

    coastalWonderSites.forEach((entry: Requirement): void => {
      expect(game.requirements.getById(entry.id), entry.id).to.equal(entry);
      // Only described: the rule is the hand-written one.
      expect(game.requirements.rulesFor(entry.id), entry.id).to.eql([]);
    });
  });
});
