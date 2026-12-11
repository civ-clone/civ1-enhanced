import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
/**
 * Any unit beside another player's city with no units in it meets the city's owner, so the two may talk before the city
 * can be taken (civ-clone/web-renderer#733): a ship, an aircraft or a land unit carried at sea too
 * (civ-clone/web-renderer#1917), even though, under civ1-diplomacy's rules, it would meet no unit standing there. Only
 * when a person plays one of the two, and not while they are at peace: nothing is taken from a treaty partner without
 * the treaty being broken first. v474.05 meets only the owners of units next door, so an empty city falls without a word: this is
 * ours, on while `TALKS_BEFORE_AN_EMPTY_CITY` is. How often the two may talk is still civ1-diplomacy's to say.
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'clients' | 'interactions' | 'units'>
) => Meets[];
export default getRules;
