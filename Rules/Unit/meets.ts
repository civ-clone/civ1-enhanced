import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
import { Peace } from '@civ-clone/library-diplomacy/Declarations';
import Player from '@civ-clone/core-player/Player';
import { TALKS_BEFORE_AN_EMPTY_CITY_RULE } from '../../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import isHuman from '@civ-clone/civ1-difficulty/isHuman';

/**
 * Any unit beside another player's city with no units in it meets the city's owner, so the two may talk before the city
 * can be taken (civ-clone/web-renderer#733): a ship, an aircraft or a land unit carried at sea too
 * (civ-clone/web-renderer#1917), even though, under civ1-diplomacy's rules, it would meet no unit standing there. Only
 * when a person plays one of the two, and not while they are at peace: nothing is taken from a treaty partner without
 * the treaty being broken first. v474.05 meets only the owners of units next door, so an empty city falls without a word: this is
 * ours, on while `TALKS_BEFORE_AN_EMPTY_CITY` is. How often the two may talk is still civ1-diplomacy's to say.
 */
export const getRules = (
  game: Pick<Game, 'cities' | 'clients' | 'interactions' | 'units'>
): Meets[] => {
  const ownersOfEmptyCitiesBeside = (unit: Unit): Player[] =>
    unit
      .tile()
      .getNeighbours()
      .flatMap((tile) => {
        const city = game.cities.getByTile(tile);

        return city !== null && game.units.getByTile(tile).length === 0
          ? [city.player()]
          : [];
      })
      .filter(
        (owner) =>
          owner !== unit.player() &&
          (isHuman(owner, game.clients) ||
            isHuman(unit.player(), game.clients)) &&
          !game.interactions
            .getByPlayers(owner, unit.player())
            .some(
              (interaction) =>
                interaction instanceof Peace && interaction.active()
            )
      );

  return [
    new Meets(
      TALKS_BEFORE_AN_EMPTY_CITY_RULE,
      new Effect(ownersOfEmptyCitiesBeside)
    ),
  ];
};

export default getRules;
