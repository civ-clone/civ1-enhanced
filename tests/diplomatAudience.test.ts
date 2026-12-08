import { DIPLOMATS_MEET_AS_AT_BORDERS, ENHANCED } from '../RuleSets';
import { DIPLOMAT_AUDIENCE_RULE } from '@civ-clone/civ1-diplomacy/Rules/Unit/leader-met';
import { DIPLOMAT_MEETING_RULE } from '../RuleIds';
import { Game } from '@civ-clone/core-game/Game';
import { expect } from 'chai';
import loadGame, { pluginOrder } from './lib/loadGame';

// How a Diplomat's meeting with a leader is held, with `DIPLOMATS_MEET_AS_AT_BORDERS` on or off: the audience itself
//  is civ1-diplomacy's, tested there. Only its rule that notes the request is registered here, before this package, as
//  the plugin loader has it.
const game = (on?: boolean): Game => {
  const game = loadGame(['civ1-diplomacy'], pluginOrder);

  if (on !== undefined) {
    game.ruleSets.set(DIPLOMATS_MEET_AS_AT_BORDERS, on);
  }

  return game;
};

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

describe('a Diplomat’s meeting with a leader (civ-clone/web-renderer#1746)', (): void => {
  it("takes the place of civ1-diplomacy's rule, with one of its own that notes nothing", (): void => {
    const set = game().ruleSets.get(DIPLOMATS_MEET_AS_AT_BORDERS)!;

    expect(DIPLOMATS_MEET_AS_AT_BORDERS).to.equal(
      'civ1-enhanced:diplomats-meet-as-at-borders'
    );
    expect(set.memberIds()).to.eql([DIPLOMAT_MEETING_RULE]);
    expect(set.supersedes()).to.eql([DIPLOMAT_AUDIENCE_RULE]);
    expect(DIPLOMAT_AUDIENCE_RULE).to.equal(
      'civ1-diplomacy:unit/leader-met/audience'
    );
  });

  it('should be on to start with, so the request is not noted and the meeting is held as any other, as the game always has', (): void => {
    const started = game();

    expect(started.ruleSets.state(DIPLOMATS_MEET_AS_AT_BORDERS)).to.equal('on');
    expect(enabled(started, DIPLOMAT_AUDIENCE_RULE)).false;
    expect(enabled(started, DIPLOMAT_MEETING_RULE)).true;
  });

  it("should leave civ1-diplomacy's rule to note the request when it's off, or all of Civ1 Enhanced is, as v474.05 does", (): void => {
    const off = game(false);

    expect(enabled(off, DIPLOMAT_AUDIENCE_RULE)).true;
    expect(enabled(off, DIPLOMAT_MEETING_RULE)).false;

    const plain = game();

    plain.ruleSets.set(ENHANCED, false);

    expect(enabled(plain, DIPLOMAT_AUDIENCE_RULE)).true;
  });
});
