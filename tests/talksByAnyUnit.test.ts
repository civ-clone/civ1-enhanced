import { Air, Land, Naval } from '@civ-clone/civ1-unit/Types';
import { ENHANCED, TALKS_BY_ANY_UNIT } from '../RuleSets';
import {
  MEETS_NEIGHBOURS_RULE,
  MEETS_ON_LAND_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import loadGame, { buildWorld } from './lib/loadGame';
import Player from '@civ-clone/core-player/Player';
import { TALKS_BY_ANY_UNIT_RULE } from '../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import playersMet from '@civ-clone/library-diplomacy/lib/playersMet';

class Warrior extends Land {}
class Trireme extends Naval {}
class Fighter extends Air {}

// Whether a unit of `Ours` meets the owner of a unit of `Theirs` beside it, under civ1-diplomacy's rules and this
//  package's, with the set on or off (or all of Civ1 Enhanced off).
const meets = async (
  Ours: typeof Unit,
  Theirs: typeof Unit,
  state: 'on' | 'off' | 'enhanced off'
): Promise<boolean> => {
  const game = loadGame(['civ1-diplomacy']),
    world = await buildWorld(game),
    us = new Player(game.rules),
    them = new Player(game.rules),
    ours = new Ours(null, us, world.get(0, 0), game.rules);

  game.players.register(us, them);
  game.units.register(
    ours,
    new Theirs(null, them, world.get(1, 1), game.rules)
  );

  if (state === 'off') {
    game.ruleSets.set(TALKS_BY_ANY_UNIT, false);
  }

  if (state === 'enhanced off') {
    game.ruleSets.set(ENHANCED, false);
  }

  return playersMet(ours, game.units, game.rules).includes(them);
};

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

  it('should be on to start with', (): void => {
    expect(
      loadGame(['civ1-diplomacy']).ruleSets.state(TALKS_BY_ANY_UNIT)
    ).to.equal('on');
  });

  it('should have a ship or an aircraft meet the owner of a unit beside it, with the set on', async (): Promise<void> => {
    expect(await meets(Trireme, Warrior, 'on')).true;
    expect(await meets(Fighter, Warrior, 'on')).true;
  });

  it('should have a land unit meet the owner of a ship or an aircraft beside it, with the set on', async (): Promise<void> => {
    expect(await meets(Warrior, Fighter, 'on')).true;
    expect(await meets(Warrior, Trireme, 'on')).true;
  });

  it('should have a ship or an aircraft meet no one, and a land unit no aircraft, with it or all of Civ1 Enhanced off', async (): Promise<void> => {
    for (const state of ['off', 'enhanced off'] as const) {
      expect(await meets(Trireme, Warrior, state), state).false;
      expect(await meets(Fighter, Warrior, state), state).false;
      expect(await meets(Warrior, Fighter, state), state).false;
      expect(await meets(Warrior, Warrior, state), state).true;
    }
  });
});
