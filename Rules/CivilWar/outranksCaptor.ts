import { CIVIL_WAR_OUTRANKS_CAPTOR_RULE } from '../../RuleIds';
import City from '@civ-clone/core-city/City';
import CivilWar from '@civ-clone/base-civil-war/Rules/CivilWar';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import isBarbarian from '@civ-clone/base-civilization-barbarian/isBarbarian';
import { outranks } from '@civ-clone/civ1-game-end/lib/civilWar';

/**
 * An empire splits when it outranks whoever took its capital, a person's empire too, as the manual has it
 * (civ-clone/web-renderer#125). v474.05 splits only a computer player's, and only when it outranks the person playing,
 * whoever took the capital (`civ1-game-end`'s two rules, which this takes the place of while `CIVIL_WAR_BY_CAPTOR` is
 * on). The barbarians have no rating, so an empire always outranks them when they take its capital. The rest of the
 * conditions are `civ1-game-end`'s still: the Palace city, taken by conquest, of more than 4.
 */
export const getRules = (game: Game): CivilWar[] => [
  new CivilWar(
    CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
    new Effect(
      (city: City, captor: Player, loser: Player): boolean =>
        !isBarbarian(loser) &&
        // The barbarians aren't rated, so any empire outranks them.
        (isBarbarian(captor) || outranks(game, city, captor, loser, captor))
    )
  ),
];

export default getRules;
