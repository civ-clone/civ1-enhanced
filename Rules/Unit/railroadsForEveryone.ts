import Effect from '@civ-clone/core-rule/Effect';
import FreeRailroadMove from '@civ-clone/civ1-unit/Rules/FreeRailroadMove';
import { RAILROAD_FOR_EVERYONE_RULE } from '../../RuleIds';

/**
 * Railroads for everyone, as the game always had them (civ-clone/web-renderer#1134): every unit moves for nothing along a
 * railroad, where v474.05 gives that only to the human's units moved by hand (`civ1-unit`'s `RAILROAD_BY_HAND_RULE`,
 * which this takes the place of while `RAILROADS_FOR_EVERYONE` is on).
 */
export const getRules = (): FreeRailroadMove[] => [
  // What allows everyone is superseding `civ1-unit`'s refusal: a `FreeRailroadMove` rule that answers `true` can't undo
  //  another's `false`. This gives the set a rule of its own, as a set with nothing to switch can't be switched.
  new FreeRailroadMove(
    RAILROAD_FOR_EVERYONE_RULE,
    new Effect((): boolean => true)
  ),
];

export default getRules;
