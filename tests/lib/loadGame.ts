import { Game, GameSlots } from '@civ-clone/core-game/Game';
import FillGenerator from '@civ-clone/simple-world-generator/tests/lib/FillGenerator';
import { Grassland } from '@civ-clone/civ1-world/Terrains';
import World from '@civ-clone/core-world/World';
import registerBarbarians from '@civ-clone/civ1-barbarians/registerRules';
import registerCity from '@civ-clone/civ1-city/registerRules';
import registerCityImprovement from '@civ-clone/civ1-city-improvement/registerRules';
import * as Advances from '@civ-clone/civ1-science/Advances';
import registerEnhanced from '../../registerRules';
import registerUnit from '@civ-clone/civ1-unit/registerRules';
import registerWonder from '@civ-clone/civ1-wonder/registerRules';
import {
  DISTRIBUTION_RULES,
  RANDOM_HUTS_RULE,
} from '@civ-clone/civ1-goody-hut/RuleIds';
import { STARTING_ADVANCES_RULE } from '@civ-clone/civ1-science/RuleIds';

/** The Civ1 packages whose rules this one's sets change, or whose entries they read. */
export type Civ1Package =
  | 'civ1-barbarians'
  | 'civ1-city'
  | 'civ1-city-disaster'
  | 'civ1-city-improvement'
  | 'civ1-diplomacy'
  | 'civ1-game-end'
  | 'civ1-goody-hut'
  | 'civ1-player'
  | 'civ1-science'
  | 'civ1-unit'
  | 'civ1-wonder'
  | 'civ1-world'
  | 'simple-ai-client';

export type Package = Civ1Package | 'civ1-enhanced';

const registers: { [name in Package]: (game: Game) => void } = {
  'civ1-barbarians': registerBarbarians,
  'civ1-city': registerCity,
  // Required only when asked for, as `civ1-world` is: importing `registerRules` registers its rules into the default
  //  game, which other tests use.
  'civ1-city-disaster': (game: Game): void =>
    require('@civ-clone/civ1-city-disaster/registerRules').register(game),
  'civ1-city-improvement': registerCityImprovement,
  // Only its rules that `DIPLOMATS_MEET_AS_AT_BORDERS`, `AUDIENCES_RESTART_CLOCK`, `CONTACT_BY_ANY_UNIT` and
  //  `TALKS_BY_ANY_UNIT` take the place of: the one that notes a Diplomat's request (civ-clone/web-renderer#1746), the
  //  one that keeps an audience off the meeting clock (#1797), the one where only a land unit on land makes contact,
  //  and the two where only a land unit on land meets anyone (#1811). The rest hold the talks themselves.
  'civ1-diplomacy': (game: Game): void => {
    const dependencies = {
      clientRegistry: game.clients,
      interactionRegistry: game.interactions,
      ruleRegistry: game.rules,
      turn: game.turn,
      unitRegistry: game.units,
    };

    game.rules.register(
      ...require('@civ-clone/civ1-diplomacy/Rules/Unit/leader-met').getRules(
        dependencies
      ),
      ...require('@civ-clone/civ1-diplomacy/Rules/Negotiation/restarts-clock').getRules(
        dependencies
      ),
      ...require('@civ-clone/civ1-diplomacy/Rules/Unit/makes-contact').getRules(
        dependencies
      ),
      ...require('@civ-clone/civ1-diplomacy/Rules/Unit/meets').getRules(
        dependencies
      )
    );
  },
  'civ1-enhanced': registerEnhanced,
  // The civil war's rules, two of which `CIVIL_WAR_BY_CAPTOR` takes the place of (civ-clone/web-renderer#125).
  //  Required only when asked for, as `civ1-world` is.
  'civ1-game-end': (game: Game): void =>
    require('@civ-clone/civ1-game-end/registerRules').register(game),
  // Required only when asked for, as `civ1-world` is: importing `registerRules` registers its rules into the default
  //  game, which other tests use.
  'civ1-goody-hut': (game: Game): void =>
    require('@civ-clone/civ1-goody-hut/registerRules').register(game),
  // Only its start handicap, which `RANDOM_STARTING_ADVANCES` takes the place of (civ-clone/web-renderer#1646): the
  //  rest of its rules seat players as a world is built, which the worlds built here don't want.
  'civ1-player': (game: Game): void => {
    game.rules.register(
      ...require('@civ-clone/civ1-player/Rules/Players/seated').getRules(
        game.playerResearch,
        game.rules,
        game.units,
        game.rng
      )
    );
  },
  // Its advances too, which the package registers into the default game's registry when imported. Required only
  //  when asked for: importing `registerRules` registers its rules into the default game, which other tests use.
  'civ1-science': (game: Game): void => {
    game.advances.register(...Object.values(Advances));
    require('@civ-clone/civ1-science/registerRules').register(game);
  },
  'civ1-unit': registerUnit,
  'civ1-wonder': registerWonder,
  // Required only when asked for, as `civ1-science` is: importing `registerRules` registers its rules into the default
  //  game, which other tests use.
  'civ1-world': (game: Game): void =>
    require('@civ-clone/civ1-world/registerRules').register(game),
  // The computer players' own rules, one of which `CROWDING_KEEPS_CITY_SPACING` takes the place of
  //  (civ-clone/web-renderer#174). Required only when asked for, as `civ1-world` is.
  'simple-ai-client': (game: Game): void =>
    require('@civ-clone/simple-ai-client/registerRules').register(game),
};

/** The order the plugin loader registers packages in: by name. */
export const pluginOrder: Package[] = (
  Object.keys(registers) as Package[]
).sort();

/** Every Civ1 package whose rules this one's sets change. */
export const civ1Packages: Civ1Package[] = [
  'civ1-barbarians',
  'civ1-city',
  'civ1-city-improvement',
  'civ1-unit',
  'civ1-wonder',
  'civ1-world',
];

/**
 * Those and `civ1-science`, whose cost rule `FIXED_RESEARCH_COSTS` takes the place of: for the tests of every set
 * together. Not loaded by the others, as its rule giving each player added research would clash with theirs.
 */
export const everyPackage: Civ1Package[] = [
  ...civ1Packages,
  // civ-clone/web-renderer#150
  'civ1-city-disaster',
  // civ-clone/web-renderer#1746
  'civ1-diplomacy',
  // civ-clone/web-renderer#125
  'civ1-game-end',
  // civ-clone/web-renderer#1630, #655: only here, as a world it builds draws for its huts.
  'civ1-goody-hut',
  // civ-clone/web-renderer#1646
  'civ1-player',
  'civ1-science',
  // civ-clone/web-renderer#174
  'simple-ai-client',
];

/**
 * A game with the Civ1 packages named (all of them unless told otherwise) and this one registered against it, in the
 * order given: the plugin loader's, by name, unless told otherwise. `slots` are the game's own, such as its `rng`.
 */
export const loadGame = (
  packages: Civ1Package[] = civ1Packages,
  order: Package[] = pluginOrder,
  slots: Partial<GameSlots> = {}
): Game => {
  const game = new Game(slots);

  order
    .filter(
      (name: Package): boolean =>
        name === 'civ1-enhanced' || packages.includes(name)
    )
    .forEach((name: Package): void => registers[name](game));

  // Without civ1-goody-hut there are no huts, which no game is without: civ1-goody-hut's random placement, which this
  //  package registers, is switched off for good, so a world built here draws nothing for huts
  //  (civ-clone/web-renderer#1630). Switched off, not taken out: the set it belongs to would otherwise hold nothing.
  if (!packages.includes('civ1-goody-hut')) {
    [RANDOM_HUTS_RULE, ...Object.values(DISTRIBUTION_RULES)].forEach(
      (id: string): void => {
        game.rules.getById(id)?.disable();
      }
    );
  }

  // Without civ1-science no player has research, which no game is without: civ1-science's random starting advances,
  //  which this package registers, are switched off for good, as the huts are (civ-clone/web-renderer#1646).
  if (!packages.includes('civ1-science')) {
    game.rules.getById(STARTING_ADVANCES_RULE)?.disable();
  }

  return game;
};

/** A Grassland world, 5 × 5 unless told otherwise, built with the game's rules. */
export const buildWorld = async (
  game: Game,
  size: number = 5
): Promise<World> => {
  const world = new World(new FillGenerator(size, size, Grassland), game.rules);

  await world.build();

  return world;
};

export default loadGame;

/**
 * A random number generator for a game's `rng` that returns `rolls` in turn, then `then`. `rolls` is the array itself,
 * so a test can add to it, and see what is left.
 */
export const scriptedRng = (
  rolls: number[],
  then: number = 0
): GameSlots['rng'] => {
  let calls = 0;

  return Object.assign(
    (): number => {
      calls++;

      return rolls.length > 0 ? rolls.shift()! : then;
    },
    {
      calls: (): number => calls,
      restore: (): void => {},
      seed: (): number => 0,
    }
  );
};
