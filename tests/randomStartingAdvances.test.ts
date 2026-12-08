import { RANDOM_STARTING_ADVANCES } from '../RuleSets';
import Player from '@civ-clone/core-player/Player';
import { STARTING_ADVANCES_RULE } from '@civ-clone/civ1-science/RuleIds';
import { START_HANDICAP_RULE } from '@civ-clone/civ1-player/RuleIds';
import seated from '@civ-clone/civ1-player/Rules/Players/seated';
import { Game } from '@civ-clone/core-game/Game';
import { expect } from 'chai';
import loadGame, { pluginOrder } from './lib/loadGame';

// How a civilization starts, with `RANDOM_STARTING_ADVANCES` on or off: the handicap itself is civ1-player's, tested
//  there. The plugin loader's order, where this package registers before civ1-science, and with civ1-player's rule
//  registered last, as it is there.
const game = (on?: boolean): Game => {
  const game = loadGame(['civ1-science'], pluginOrder, {
    rng: (): number => 0.99,
  });

  game.rules.register(
    ...seated(game.playerResearch, game.rules, game.units, game.rng)
  );

  if (on !== undefined) {
    game.ruleSets.set(RANDOM_STARTING_ADVANCES, on);
  }

  return game;
};

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

describe('random starting advances (civ-clone/web-renderer#1646)', (): void => {
  it("is civ1-science's rule, in the place of civ1-player's start handicap", (): void => {
    const set = game().ruleSets.get(RANDOM_STARTING_ADVANCES)!;

    expect(RANDOM_STARTING_ADVANCES).to.equal(
      'civ1-enhanced:random-starting-advances'
    );
    expect(set.memberIds()).to.eql([STARTING_ADVANCES_RULE]);
    expect(set.supersedes()).to.eql([START_HANDICAP_RULE]);
  });

  it('should be on to start with, so a new player has random advances and no handicap, as the game always has', (): void => {
    const started = game();

    expect(started.ruleSets.state(RANDOM_STARTING_ADVANCES)).to.equal('on');
    expect(enabled(started, STARTING_ADVANCES_RULE)).true;
    expect(enabled(started, START_HANDICAP_RULE)).false;

    const research = started.playerResearch.getByPlayer(
      new Player(started.rules)
    );

    // Three, the most there can be, each a starting advance.
    expect(research.complete()).length(3);
    expect(research.startingAdvances()).length(3);
  });

  it("should give a new player no advances when it's off, and leave the handicap to help, as v474.05 does", (): void => {
    const started = game(false);

    expect(enabled(started, STARTING_ADVANCES_RULE)).false;
    expect(enabled(started, START_HANDICAP_RULE)).true;
    expect(
      started.playerResearch.getByPlayer(new Player(started.rules)).complete()
    ).length(0);
  });
});
