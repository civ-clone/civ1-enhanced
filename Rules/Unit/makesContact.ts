import { CONTACT_BY_ANY_UNIT_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import MakesContact from '@civ-clone/civ1-diplomacy/Rules/Unit/MakesContact';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * Any unit, a ship or an aircraft too, wherever it is, makes contact with the owners of the units beside it and of any
 * city beside it, an empty one included, while `CONTACT_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the
 * place of civ1-diplomacy's `unit/makes-contact/on-land`, where only a land unit on land makes contact, with the owners
 * of units on land that aren't aircraft. civ1-diplomacy still says when a unit looks round, and leaves the barbarians
 * out.
 */
export const getRules = (
  game: Pick<Game, 'cities' | 'units'>
): MakesContact[] => [
  new MakesContact(
    CONTACT_BY_ANY_UNIT_RULE,
    new Effect((unit: Unit): Player[] =>
      unit
        .tile()
        .getNeighbours()
        .flatMap((tile: Tile): Player[] => {
          const city = game.cities.getByTile(tile);

          return [
            ...game.units.getByTile(tile).map((other: Unit) => other.player()),
            ...(city === null ? [] : [city.player()]),
          ];
        })
        .filter((player: Player): boolean => player !== unit.player())
    )
  ),
];

export default getRules;
