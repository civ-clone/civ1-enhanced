import {
  BEST_DEFENDER_FIRST_RULE,
  NO_FIRST_BUILD_RULE,
  NO_REPEAT_RULE,
} from '../../RuleIds';
import {
  MechanizedInfantry,
  Musketman,
  Rifleman,
  Spearman,
  Warrior,
} from '@civ-clone/civ1-unit/Units';
import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import City from '@civ-clone/core-city/City';
import { CityBuildRegistry } from '@civ-clone/core-city-build/CityBuildRegistry';
import { ClientRegistry } from '@civ-clone/core-client/ClientRegistry';
import Created from '@civ-clone/core-city/Rules/Created';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { Low } from '@civ-clone/core-rule/Priorities';
import Unit from '@civ-clone/core-unit/Unit';
import isHuman from '@civ-clone/civ1-difficulty/isHuman';

/** What a person's new city builds first while `BEST_DEFENDER_FIRST` is on, best first (civ-clone/web-renderer#1908). */
export const bestDefenders: (typeof Unit)[] = [
  MechanizedInfantry,
  Rifleman,
  Musketman,
  Spearman,
  Warrior,
];

/**
 * In place of civ1-unit's first build while `BEST_DEFENDER_FIRST` is on (civ-clone/web-renderer#1908): a person's new
 *  city starts on the best defender it can build (`bestDefenders`), as play was (#691), rather than v474.05's three.
 *  As civ1-unit's: Low, so after the ruleset's given the city its build, and the build looked for in the effect, as
 *  every `Created` rule's criteria are checked before any effect runs. A computer player's city has its own choice.
 */
export const getBestDefenderFirstRules = (
  cityBuildRegistry: Pick<CityBuildRegistry, 'filter'>,
  clientRegistry: ClientRegistry
): Created[] => [
  new Created(
    BEST_DEFENDER_FIRST_RULE,
    new Low(),
    new Criterion((city: City): boolean =>
      isHuman(city.player(), clientRegistry)
    ),
    new Effect((city: City): void => {
      const [cityBuild] = cityBuildRegistry.filter(
        (cityBuild) => cityBuild.city() === city
      );

      if (!cityBuild || cityBuild.building() !== null) {
        return;
      }

      const available = cityBuild
          .available()
          .map((buildItem) => buildItem.item()),
        defender = bestDefenders.find((UnitType) =>
          available.includes(UnitType)
        );

      if (defender) {
        cityBuild.build(defender);
      }
    })
  ),
];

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
