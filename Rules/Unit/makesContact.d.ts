import { Game } from '@civ-clone/core-game';
import MakesContact from '@civ-clone/civ1-diplomacy/Rules/Unit/MakesContact';
/**
 * Any unit, a ship or an aircraft too, wherever it is, makes contact with the owners of the units beside it and of any
 * city beside it, an empty one included, while `CONTACT_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the
 * place of civ1-diplomacy's `unit/makes-contact/on-land`, where only a land unit on land makes contact, with the owners
 * of units on land that aren't aircraft. civ1-diplomacy still says when a unit looks round, and leaves the barbarians
 * out.
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'units'>
) => MakesContact[];
export default getRules;
