import { AUDIENCE_RESTARTS_CLOCK_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import OpenedTalks from '@civ-clone/base-diplomacy/OpenedTalks';
import RestartsClock from '@civ-clone/civ1-diplomacy/Rules/Negotiation/RestartsClock';

/**
 * Every meeting restarts the meeting clock, a Diplomat's audience too, while `AUDIENCES_RESTART_CLOCK` is on. In the
 * place of civ1-diplomacy's `negotiation/restarts-clock/not-an-audience`, which leaves the clock as it was after an
 * audience, as v474.05 does (civ-clone/web-renderer#1797). Talks an add-on lets a person open aren't meetings of the
 * leader's, and leave it as it was here too, or opening them would keep the leader from ever coming
 * (civ-clone/web-renderer#2133). A rule set switches rules, so the set needs one of its own
 * to stand in that rule's place.
 */
export const getRules = (): RestartsClock[] => [
  new RestartsClock(
    AUDIENCE_RESTARTS_CLOCK_RULE,
    new Effect(
      (negotiation: Negotiation): boolean =>
        !(negotiation instanceof OpenedTalks)
    )
  ),
];

export default getRules;
