import {
  AUDIENCES_RESTART_CLOCK,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  ENHANCED,
} from '../RuleSets';
import Game from '@civ-clone/core-game/Game';
import { RuleSetChoice } from '@civ-clone/core-rule/RuleSetRegistry';
import { expect } from 'chai';
import { register } from '../registerRules';
import { ruleSetStarts } from '../ruleSetStarts';

const madeWith = { '@civ-clone/civ1-enhanced': '0.1.22' },
  allOff = ruleSetStarts['0.1.22'].map(
    (id): RuleSetChoice => ({ id, value: false })
  ),
  restored = (choices: RuleSetChoice[], from = madeWith): Game => {
    const game = new Game();

    register(game);

    expect(game.ruleSets.restore(choices, from)).to.eql([]);

    return game;
  };

describe('a save made with an earlier version (civ-clone/web-renderer#2432)', (): void => {
  it('should keep everything off that had every set off, the sets added since with the rest', (): void => {
    const { ruleSets } = restored(allOff);

    expect(ruleSets.state(ENHANCED)).to.equal('off');
    expect(ruleSets.choices()).to.eql([{ id: ENHANCED, value: false }]);
  });

  it('should be left as it says with one set left on, or with none switched', (): void => {
    const oneOn = restored(allOff.slice(1)).ruleSets;

    expect(oneOn.state(allOff[0].id)).to.equal('on');
    expect(oneOn.state(allOff[1].id)).to.equal('off');
    expect(oneOn.state(AUDIENCES_RESTART_CLOCK)).to.equal('on');

    expect(restored([]).ruleSets.choices()).to.eql([]);
  });

  it('should name only sets there are, that every later version started on too', (): void => {
    const versions = Object.values(ruleSetStarts),
      { ruleSets } = restored([]);

    versions.forEach((ids, index) => {
      expect(ids).to.include.members(versions[Math.max(index - 1, 0)]);
      // Computer players' upkeep started on in these, and has started off since (civ-clone/web-renderer#1670).
      ids.forEach((id) =>
        expect(ruleSets.state(id), id).to.equal(
          id === COMPUTER_PLAYERS_PAY_UPKEEP ? 'off' : 'on'
        )
      );
    });
  });
});
