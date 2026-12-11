import { Air, Land, Naval } from '@civ-clone/civ1-unit/Types';
import { ENHANCED, TALKS_BY_ANY_UNIT } from '../RuleSets';
import { Grassland, Ocean } from '@civ-clone/civ1-world/Terrains';
import {
  MEETS_NEIGHBOURS_RULE,
  MEETS_ON_LAND_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import playersMet, {
  playersAdded,
} from '@civ-clone/library-diplomacy/lib/playersMet';
import FillGenerator from '@civ-clone/simple-world-generator/tests/lib/FillGenerator';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import { TALKS_BY_ANY_UNIT_RULE } from '../RuleIds';
import Terrain from '@civ-clone/core-terrain/Terrain';
import Unit from '@civ-clone/core-unit/Unit';
import World from '@civ-clone/core-world/World';
import { expect } from 'chai';
import loadGame from './lib/loadGame';

class Warrior extends Land {}
class Trireme extends Naval {}
class Fighter extends Air {}

type Where = 'land' | 'sea';
type State = 'on' | 'off' | 'enhanced off';

// A 3 × 3 world of Grassland, but for the two squares the units stand on: (0, 0) and (1, 1).
const worldFor = async (game: Game, ours: Where, theirs: Where) => {
  const terrain = (where: Where): Terrain =>
      where === 'land' ? new Grassland() : new Ocean(),
    world = new World(
      new (class extends FillGenerator {
        generate(): Promise<Terrain[]> {
          return Promise.resolve(
            new Array(9)
              .fill(0)
              .map(
                (_, i: number): Terrain =>
                  i === 0
                    ? terrain(ours)
                    : i === 4
                    ? terrain(theirs)
                    : new Grassland()
              )
          );
        }
      })(3, 3, Grassland),
      game.rules
    );

  await world.build();

  return world;
};

// Whom a unit of `Ours` standing on `ours` meets beside a unit of `Theirs` standing on `theirs`, under civ1-diplomacy's
//  rules and this package's, with the set on or off (or all of Civ1 Enhanced off): `met`, everyone it meets, and
//  `added`, those the `Meets` rules add, as civ1-diplomacy has every unit meet as its player's turn starts.
const meets = async (
  [Ours, ours]: [typeof Unit, Where],
  [Theirs, theirs]: [typeof Unit, Where],
  state: State
): Promise<{ met: boolean; added: boolean }> => {
  const game = loadGame(['civ1-diplomacy']),
    world = await worldFor(game, ours, theirs),
    us = new Player(game.rules),
    them = new Player(game.rules),
    unit = new Ours(null, us, world.get(0, 0), game.rules);

  game.players.register(us, them);
  game.units.register(
    unit,
    new Theirs(null, them, world.get(1, 1), game.rules)
  );

  if (state === 'off') {
    game.ruleSets.set(TALKS_BY_ANY_UNIT, false);
  }

  if (state === 'enhanced off') {
    game.ruleSets.set(ENHANCED, false);
  }

  return {
    met: playersMet(unit, game.units, game.rules).includes(them),
    added: playersAdded(unit, game.rules).includes(them),
  };
};

// Pairs that meet with the set on, and not in v474.05.
const onlyWithTheSet: [string, [typeof Unit, Where], [typeof Unit, Where]][] = [
  ['a ship at sea, a land unit', [Trireme, 'sea'], [Warrior, 'land']],
  ['a ship at sea, a ship at sea', [Trireme, 'sea'], [Trireme, 'sea']],
  ['an aircraft, a land unit', [Fighter, 'land'], [Warrior, 'land']],
  ['a land unit, an aircraft', [Warrior, 'land'], [Fighter, 'land']],
  ['a land unit, a ship at sea', [Warrior, 'land'], [Trireme, 'sea']],
  [
    'a land unit carried at sea, a land unit',
    [Warrior, 'sea'],
    [Warrior, 'land'],
  ],
];

describe('talks by any unit (civ-clone/web-renderer#1811)', (): void => {
  it('is one rule, with the id the set holds, in the place of both of civ1-diplomacy’s', (): void => {
    const set = loadGame([]).ruleSets.get(TALKS_BY_ANY_UNIT)!;

    expect(TALKS_BY_ANY_UNIT).to.equal('civ1-enhanced:talks-by-any-unit');
    expect(set.memberIds()).to.eql([TALKS_BY_ANY_UNIT_RULE]);
    expect(set.supersedes()).to.eql([
      MEETS_ON_LAND_RULE,
      MEETS_NEIGHBOURS_RULE,
    ]);
  });

  it('should be on to start with, with both of civ1-diplomacy’s rules off, and give way to them when it or all of Civ1 Enhanced is unticked', (): void => {
    const game = loadGame(['civ1-diplomacy']),
      enabled = (): boolean[] =>
        [TALKS_BY_ANY_UNIT_RULE, MEETS_ON_LAND_RULE, MEETS_NEIGHBOURS_RULE].map(
          (id: string): boolean => game.rules.getById(id)!.enabled()
        );

    expect(game.ruleSets.state(TALKS_BY_ANY_UNIT)).to.equal('on');
    expect(enabled()).to.eql([true, false, false]);

    game.ruleSets.set(TALKS_BY_ANY_UNIT, false);

    expect(enabled()).to.eql([false, true, true]);

    game.ruleSets.set(TALKS_BY_ANY_UNIT, true);
    game.ruleSets.set(ENHANCED, false);

    expect(enabled()).to.eql([false, true, true]);
  });

  onlyWithTheSet.forEach(([name, ours, theirs]): void =>
    it(`should have ${name} meet, as its player's turn starts too, with the set on, and not with it or all of Civ1 Enhanced off`, async (): Promise<void> => {
      expect(await meets(ours, theirs, 'on')).to.eql({
        met: true,
        added: true,
      });

      for (const state of ['off', 'enhanced off'] as const) {
        expect(await meets(ours, theirs, state), state).to.eql({
          met: false,
          added: false,
        });
      }
    })
  );

  it('should have a land unit on land meet a land unit on land, as its player’s turn starts too, either way', async (): Promise<void> => {
    for (const state of ['on', 'off', 'enhanced off'] as const) {
      expect(
        await meets([Warrior, 'land'], [Warrior, 'land'], state),
        state
      ).to.eql({ met: true, added: true });
    }
  });
});
