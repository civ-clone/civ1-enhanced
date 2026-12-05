import {
  Colossus,
  DarwinsVoyage,
  Lighthouse,
  MagellansExpedition,
} from '@civ-clone/civ1-wonder/Wonders';
import { COASTAL_WONDER_RULES } from '../RuleIds';
import { IConstructor } from '@civ-clone/core-registry/Registry';

/**
 * The Wonders of the sea, which a city builds only on the coast while `COASTAL_WONDERS` is on, with their rules' ids
 *  (civ-clone/web-renderer#847). Here, apart from the rules and the entries that describe them, so either may import
 *  the other.
 */
export const coastalWonders: [IConstructor, string][] = [
  [Colossus, COASTAL_WONDER_RULES.Colossus],
  [Lighthouse, COASTAL_WONDER_RULES.Lighthouse],
  [MagellansExpedition, COASTAL_WONDER_RULES.MagellansExpedition],
  [DarwinsVoyage, COASTAL_WONDER_RULES.DarwinsVoyage],
];

export default coastalWonders;
