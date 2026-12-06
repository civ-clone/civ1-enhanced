import FreeRailroadMove from '@civ-clone/civ1-unit/Rules/FreeRailroadMove';
/**
 * Railroads for everyone, as the game always had them (civ-clone/web-renderer#1134): every unit moves for nothing along a
 * railroad, where v474.05 gives that only to the human's units moved by hand (`civ1-unit`'s `RAILROAD_BY_HAND_RULE`,
 * which this takes the place of while `RAILROADS_FOR_EVERYONE` is on).
 */
export declare const getRules: () => FreeRailroadMove[];
export default getRules;
