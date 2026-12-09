import { AUDIENCE_RESTARTS_CLOCK_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import RestartsClock from '@civ-clone/civ1-diplomacy/Rules/Negotiation/RestartsClock';

/**
 * Every meeting restarts the meeting clock, a Diplomat's audience too, while `AUDIENCES_RESTART_CLOCK` is on. In the
 * place of civ1-diplomacy's `negotiation/restarts-clock/not-an-audience`, which leaves the clock as it was after an
 * audience, as v474.05 does (civ-clone/web-renderer#1797). A rule set switches rules, so the set needs one of its own
 * to stand in that rule's place.
 */
export const getRules = (): RestartsClock[] => [
  new RestartsClock(
    AUDIENCE_RESTARTS_CLOCK_RULE,
    new Effect((): boolean => true)
  ),
];

export default getRules;
