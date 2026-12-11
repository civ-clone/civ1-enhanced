import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
/**
 * Any unit, a ship or an aircraft too, wherever it is, meets the owners of the units beside it, wherever they stand,
 * while `TALKS_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the place of civ1-diplomacy's
 * `unit/meets/neighbours`, which asks the same of land units only, and of its `unit/meets-beside/on-land`, which has
 * only a land unit on land meet a unit on land that isn't an aircraft: with that superseded, every unit beside is met.
 */
export declare const getRules: (game: Pick<Game, 'rules' | 'units'>) => Meets[];
export default getRules;
