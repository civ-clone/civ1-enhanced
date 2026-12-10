import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import { CityBuildRegistry } from '@civ-clone/core-city-build/CityBuildRegistry';
import { ClientRegistry } from '@civ-clone/core-client/ClientRegistry';
import Created from '@civ-clone/core-city/Rules/Created';
import Unit from '@civ-clone/core-unit/Unit';
/** What a person's new city builds first while `BEST_DEFENDER_FIRST` is on, best first (civ-clone/web-renderer#1908). */
export declare const bestDefenders: (typeof Unit)[];
/**
 * In place of civ1-unit's first build while `BEST_DEFENDER_FIRST` is on (civ-clone/web-renderer#1908): a person's new
 *  city starts on the best defender it can build (`bestDefenders`), as play was (#691), rather than v474.05's three.
 *  As civ1-unit's: Low, so after the ruleset's given the city its build, and the build looked for in the effect, as
 *  every `Created` rule's criteria are checked before any effect runs. A computer player's city has its own choice.
 */
export declare const getBestDefenderFirstRules: (
  cityBuildRegistry: Pick<CityBuildRegistry, 'filter'>,
  clientRegistry: ClientRegistry
) => Created[];
/**
 * In place of civ1-unit's first build while `NEW_CITIES_BUILD_NOTHING` is on (civ-clone/web-renderer#1813): a new city
 *  starts on nothing, and its player chooses.
 */
export declare const getNoFirstBuildRules: () => Created[];
/**
 * In place of civ1-unit's repeat while `UNITS_DONT_REPEAT` is on (civ-clone/web-renderer#1813): a city that finishes a
 *  unit builds nothing more, and its player chooses.
 */
export declare const getNoRepeatRules: () => BuildingComplete[];
