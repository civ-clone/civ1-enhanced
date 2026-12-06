import { Railroad } from '@civ-clone/civ1-world/TileImprovements';
import {
  RAILROAD_IN_CITIES_RULE,
  RAILROAD_ON_BOTH_SQUARES_RULE,
} from '../../RuleIds';
import Action from '@civ-clone/core-unit/Action';
import BuildOnCitySquare from '@civ-clone/civ1-unit/Rules/BuildOnCitySquare';
import Criterion from '@civ-clone/core-rule/Criterion';
import Description from '@civ-clone/core-rule/Description';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import { Land } from '@civ-clone/civ1-unit/Types';
import { Move } from '@civ-clone/civ1-unit/Actions';
import MovementCost from '@civ-clone/core-unit/Rules/MovementCost';
import Tile from '@civ-clone/core-world/Tile';
import TileImprovement from '@civ-clone/core-tile-improvement/TileImprovement';
import freeRailroadMove from '@civ-clone/civ1-unit/lib/freeRailroadMove';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * Railroads in cities, as the game always had them (civ-clone/web-renderer#1029): Settlers may build a Railroad on a
 * city's square, and a land unit moves for nothing between two squares that both have a Railroad. v474.05 refuses a
 * Railroad on a city's square and moves for nothing from a Railroad to any square with a Road (`civ1-unit`'s rules,
 * which these take the place of while `RAILROADS_IN_CITIES` is on).
 */
export const getRules = (
  game: Pick<Game, 'rules' | 'tileImprovements'>
): (BuildOnCitySquare | MovementCost)[] => {
  const has = (tile: Tile, Improvement: typeof TileImprovement): boolean =>
    game.tileImprovements
      .getByTile(tile)
      .some(
        (improvement: TileImprovement): boolean =>
          improvement instanceof Improvement
      );

  return [
    // What allows a city's Railroad is superseding `civ1-unit`'s refusal: a `BuildOnCitySquare` rule that answers `true`
    //  can't undo another's `false`. This says so where the rules are listed, and gives the set a rule of its own, as a
    //  set with nothing to switch can't be switched.
    new BuildOnCitySquare(
      RAILROAD_IN_CITIES_RULE,
      new Criterion(
        (tile: Tile, Improvement: typeof TileImprovement): boolean =>
          Improvement === Railroad
      ),
      new Effect((): boolean => true)
    ),
    new MovementCost(
      RAILROAD_ON_BOTH_SQUARES_RULE,
      new Criterion(
        (unit: Unit, action: Action): boolean => action instanceof Move
      ),
      new Criterion((unit: Unit): boolean => unit instanceof Land),
      new Criterion((unit: Unit, action: Action): boolean =>
        has(action.from(), Railroad)
      ),
      new Criterion((unit: Unit, action: Action): boolean =>
        has(action.to(), Railroad)
      ),
      // Only where no `FreeRailroadMove` rule refuses it (`civ1-unit`'s, for v474.05's, while `RAILROADS_FOR_EVERYONE`
      //  is off, civ-clone/web-renderer#1134).
      new Criterion((unit: Unit, action: Action): boolean =>
        freeRailroadMove(unit, action, game.rules)
      ),
      new Effect((): number => 0),
      // What a railroad gives, for the Civilopedia (civ-clone/web-renderer#1272), as `civ1-unit`'s rule says it.
      new Description({
        type: 'route_free',
        subject: Railroad,
      })
    ),
  ];
};

export default getRules;
