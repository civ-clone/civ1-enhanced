import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
import Player from '@civ-clone/core-player/Player';
import { TALKS_BY_ANY_UNIT_RULE } from '../../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import { neighboursMet } from '@civ-clone/library-diplomacy/lib/playersMet';

/**
 * Any unit, a ship or an aircraft too, wherever it is, meets the owners of the units beside it, wherever they stand,
 * while `TALKS_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the place of civ1-diplomacy's
 * `unit/meets/neighbours`, which asks the same of land units only, and of its `unit/meets-beside/on-land`, which has
 * only a land unit on land meet a unit on land that isn't an aircraft: with that superseded, every unit beside is met.
 */
export const getRules = (game: Pick<Game, 'rules' | 'units'>): Meets[] => [
  new Meets(
    TALKS_BY_ANY_UNIT_RULE,
    new Effect((unit: Unit): Player[] =>
      neighboursMet(unit, game.units, game.rules)
    )
  ),
];

export default getRules;
