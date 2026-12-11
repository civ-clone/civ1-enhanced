import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
/**
 * Any unit, a ship or an aircraft too, wherever it is, beside another player's city with no units in it meets the city's
 * owner, as it would meet a unit standing there, so the two may talk before the city is taken (civ-clone/web-renderer#733,
 * any unit since #1917). Only when a person
 * plays one of the two, and not while they are at peace: nothing is taken from a treaty partner without the treaty
 * being broken first. v474.05 meets only the owners of units next door, so an empty city falls without a word: this is
 * ours, on while `TALKS_BEFORE_AN_EMPTY_CITY` is. How often the two may talk is still civ1-diplomacy's to say.
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'clients' | 'interactions' | 'units'>
) => Meets[];
export default getRules;
