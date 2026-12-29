import { EVERYONE_PAYS_UPKEEP_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import PaysUpkeep from '@civ-clone/civ1-city-improvement/Rules/PaysUpkeep';

/**
 * Computer players pay their city improvements' upkeep, as they did by default up to 0.1.33
 * (civ-clone/web-renderer#1670), where v474.05 charges only the person playing (`civ1-city-improvement`'s `PERSON_PAYS_UPKEEP_RULE`). Anyone a `PaysUpkeep`
 * rule says pays, pays, so this adds to that rule rather than taking its place: with `COMPUTER_PLAYERS_PAY_UPKEEP` off
 * only the person is charged.
 */
export const getRules = (): PaysUpkeep[] => [
  new PaysUpkeep(EVERYONE_PAYS_UPKEEP_RULE, new Effect((): boolean => true)),
];

export default getRules;
