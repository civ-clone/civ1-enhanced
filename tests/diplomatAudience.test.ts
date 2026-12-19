import {
  AUDIENCES_RESTART_CLOCK,
  DIPLOMATS_MEET_AS_AT_BORDERS,
  ENHANCED,
} from '../RuleSets';
import {
  DIPLOMAT_AUDIENCE_RULE,
  RESTARTS_CLOCK_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import {
  AUDIENCE_RESTARTS_CLOCK_RULE,
  DIPLOMAT_MEETING_RULE,
} from '../RuleIds';
import Client from '@civ-clone/core-client/Client';
import { Game } from '@civ-clone/core-game/Game';
import LeaderMet from '@civ-clone/base-unit-action-meet-with-leader/Rules/LeaderMet';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import OpenedTalks from '@civ-clone/base-diplomacy/OpenedTalks';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
import { diplomatAudience } from '@civ-clone/civ1-diplomacy/lib/audience';
import { lastMet } from '@civ-clone/civ1-diplomacy/lib/clock';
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

class Person extends Client {}

// Whether the talks after a person's Diplomat meets a computer player's leader are an audience.
const audienceAfterMeeting = (game: Game): boolean => {
  const person = new Player(game.rules),
    computer = new Player(game.rules);

  // A person's client is any but a computer player's, and a player with none is no person (civ1-difficulty's
  //  `isHuman`).
  game.clients.register(new Person(person));

  game.rules.process(
    LeaderMet,
    { player: () => person } as unknown as Unit,
    computer
  );

  return diplomatAudience(
    {
      clientRegistry: game.clients,
      interactionRegistry: game.interactions,
      turn: game.turn,
    } as never,
    new Negotiation(computer, person, game.rules)
  );
};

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
    expect(audienceAfterMeeting(started)).false;
  });

  it("should leave civ1-diplomacy's rule to note the request when it's off, or all of Civ1 Enhanced is, as v474.05 does", (): void => {
    const off = game(false);

    expect(enabled(off, DIPLOMAT_AUDIENCE_RULE)).true;
    expect(enabled(off, DIPLOMAT_MEETING_RULE)).false;
    expect(audienceAfterMeeting(off)).true;

    const plain = game();

    plain.ruleSets.set(ENHANCED, false);

    expect(enabled(plain, DIPLOMAT_AUDIENCE_RULE)).true;
  });
});

describe('a Diplomat’s audience and the meeting clock (civ-clone/web-renderer#1797)', (): void => {
  it("should be on to start with, superseding civ1-diplomacy's rule that an audience leaves the clock as it was", (): void => {
    const started = game(),
      set = started.ruleSets.get(AUDIENCES_RESTART_CLOCK)!;

    expect(AUDIENCES_RESTART_CLOCK).to.equal(
      'civ1-enhanced:audiences-restart-clock'
    );
    expect(set.memberIds()).to.eql([AUDIENCE_RESTARTS_CLOCK_RULE]);
    expect(set.supersedes()).to.eql([RESTARTS_CLOCK_RULE]);
    expect(started.ruleSets.state(AUDIENCES_RESTART_CLOCK)).to.equal('on');
    expect(enabled(started, RESTARTS_CLOCK_RULE)).false;
    expect(enabled(started, AUDIENCE_RESTARTS_CLOCK_RULE)).true;
  });

  it('should leave the rule on when it is off, or all of Civ1 Enhanced is, as v474.05 does', (): void => {
    const off = game();

    off.ruleSets.set(AUDIENCES_RESTART_CLOCK, false);
    expect(enabled(off, RESTARTS_CLOCK_RULE)).true;

    const plain = game();

    plain.ruleSets.set(ENHANCED, false);
    expect(enabled(plain, RESTARTS_CLOCK_RULE)).true;
  });

  it('should have an audience restart the clock while it is on, and not when it is off', (): void => {
    const clockAfterAudience = (on: boolean): number | null => {
      const played = game(false);

      played.ruleSets.set(AUDIENCES_RESTART_CLOCK, on);

      const person = new Player(played.rules),
        computer = new Player(played.rules),
        dependencies = {
          clientRegistry: played.clients,
          interactionRegistry: played.interactions,
          ruleRegistry: played.rules,
          turn: played.turn,
        } as never;

      played.clients.register(new Person(person));
      played.rules.process(
        LeaderMet,
        { player: () => person } as unknown as Unit,
        computer
      );

      const audience = new Negotiation(computer, person, played.rules);

      expect(diplomatAudience(dependencies, audience)).true;

      played.interactions.register(audience);

      return lastMet(dependencies, computer, person);
    };

    expect(clockAfterAudience(true)).to.equal(0);
    expect(clockAfterAudience(false)).to.be.null;
  });

  // Else opening them again and again would keep the leader from ever coming.
  it('should leave the clock as it was after talks a person opens, on or off', (): void => {
    [true, false].forEach((on) => {
      const played = game();

      played.ruleSets.set(AUDIENCES_RESTART_CLOCK, on);

      const person = new Player(played.rules),
        computer = new Player(played.rules),
        dependencies = {
          clientRegistry: played.clients,
          interactionRegistry: played.interactions,
          ruleRegistry: played.rules,
          turn: played.turn,
        } as never;

      played.clients.register(new Person(person));
      played.interactions.register(
        new OpenedTalks(person, computer, played.rules)
      );

      expect(lastMet(dependencies, computer, person)).to.be.null;

      played.interactions.register(
        new Negotiation(computer, person, played.rules)
      );

      expect(lastMet(dependencies, computer, person)).to.equal(0);
    });
  });
});
