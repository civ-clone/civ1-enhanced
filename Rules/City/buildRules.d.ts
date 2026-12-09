import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import Created from '@civ-clone/core-city/Rules/Created';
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
