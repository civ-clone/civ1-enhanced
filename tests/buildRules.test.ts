import {
  FIRST_BUILD_DEFENDER_RULE as CIV1_FIRST_BUILD_DEFENDER,
  REPEAT_UNIT_RULE as CIV1_REPEAT_UNIT,
} from '@civ-clone/civ1-unit/RuleIds';
import { NEW_CITIES_BUILD_NOTHING, UNITS_DONT_REPEAT } from '../RuleSets';
import { NO_FIRST_BUILD_RULE, NO_REPEAT_RULE } from '../RuleIds';
import Game from '@civ-clone/core-game/Game';
import { expect } from 'chai';
import loadGame from './lib/loadGame';

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

// Which of each pair runs: civ1-unit's v474.05 rule, or ours in its place. What civ1-unit's rules do is tested there.
const running = (game: Game) => ({
  firstBuild: [
    enabled(game, CIV1_FIRST_BUILD_DEFENDER),
    enabled(game, NO_FIRST_BUILD_RULE),
  ],
  repeat: [enabled(game, CIV1_REPEAT_UNIT), enabled(game, NO_REPEAT_RULE)],
});

describe('the build options as rules (civ-clone/web-renderer#1813)', (): void => {
  it('should hold one rule each, superseding civ1-unit’s', (): void => {
    const game = loadGame(['civ1-unit']);

    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.memberIds()).to.eql([
      NO_FIRST_BUILD_RULE,
    ]);
    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.supersedes()).to.eql([
      CIV1_FIRST_BUILD_DEFENDER,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.memberIds()).to.eql([
      NO_REPEAT_RULE,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.supersedes()).to.eql([
      CIV1_REPEAT_UNIT,
    ]);
  });

  it('should start with a new city building a defender, as v474.05, and a city asking after each unit, as play was', (): void => {
    const game = loadGame(['civ1-unit']);

    expect(game.ruleSets.state(NEW_CITIES_BUILD_NOTHING)).to.equal('off');
    expect(game.ruleSets.state(UNITS_DONT_REPEAT)).to.equal('on');
    expect(running(game)).to.eql({
      firstBuild: [true, false],
      repeat: [false, true],
    });
    expect(game.ruleSets.choices()).to.eql([]);
  });

  it('should switch each way, and keep the choice through a save', (): void => {
    const game = loadGame(['civ1-unit']);

    game.ruleSets.set(NEW_CITIES_BUILD_NOTHING, true);
    game.ruleSets.set(UNITS_DONT_REPEAT, false);

    expect(running(game)).to.eql({
      firstBuild: [false, true],
      repeat: [true, false],
    });

    const choices = game.ruleSets.choices(),
      restored = loadGame(['civ1-unit']);

    expect(choices).to.eql([
      { id: NEW_CITIES_BUILD_NOTHING, value: true },
      { id: UNITS_DONT_REPEAT, value: false },
    ]);
    expect(restored.ruleSets.restore(choices)).to.eql([]);
    expect(running(restored)).to.eql(running(game));
  });

  it('should leave both of civ1-unit’s rules running with the parent switched off', (): void => {
    const game = loadGame(['civ1-unit']);

    game.ruleSets.set('civ1-enhanced', false);

    expect(running(game)).to.eql({
      firstBuild: [true, false],
      repeat: [true, false],
    });
  });
});
