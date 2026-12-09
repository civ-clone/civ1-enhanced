import { NO_FIRST_BUILD_RULE, NO_REPEAT_RULE } from '../../RuleIds';
import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import Created from '@civ-clone/core-city/Rules/Created';
import Effect from '@civ-clone/core-rule/Effect';

/**
 * In place of civ1-unit's first build while `NEW_CITIES_BUILD_NOTHING` is on (civ-clone/web-renderer#1813): a new city
 *  starts on nothing, and its player chooses.
 */
export const getNoFirstBuildRules = (): Created[] => [
  new Created(NO_FIRST_BUILD_RULE, new Effect((): void => {})),
];

/**
 * In place of civ1-unit's repeat while `UNITS_DONT_REPEAT` is on (civ-clone/web-renderer#1813): a city that finishes a
 *  unit builds nothing more, and its player chooses.
 */
export const getNoRepeatRules = (): BuildingComplete[] => [
  new BuildingComplete(NO_REPEAT_RULE, new Effect((): void => {})),
];
