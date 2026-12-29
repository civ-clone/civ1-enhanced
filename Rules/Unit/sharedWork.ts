import {
  UnitRegistry,
  instance as unitRegistryInstance,
} from '@civ-clone/core-unit/UnitRegistry';
import BuildingFortress from '@civ-clone/base-unit-action-build-fortress/Rules/BuildingFortress';
import BuildingIrrigation from '@civ-clone/base-unit-action-build-irrigation/Rules/BuildingIrrigation';
import BuildingMine from '@civ-clone/base-unit-action-build-mine/Rules/BuildingMine';
import BuildingRailroad from '@civ-clone/base-unit-action-build-railroad/Rules/BuildingRailroad';
import BuildingRoad from '@civ-clone/base-unit-action-build-road/Rules/BuildingRoad';
import Busy from '@civ-clone/core-unit/Rules/Busy';
import CleaningPollution from '@civ-clone/base-unit-action-clean-pollution/Rules/CleaningPollution';
import ClearingForest from '@civ-clone/base-unit-action-clear-forest/Rules/ClearingForest';
import ClearingJungle from '@civ-clone/base-unit-action-clear-jungle/Rules/ClearingJungle';
import ClearingSwamp from '@civ-clone/base-unit-action-clear-swamp/Rules/ClearingSwamp';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { SHARED_JOBS_RULE, SHARED_WORK_RULE } from '../../RuleIds';
import PlantingForest from '@civ-clone/base-unit-action-plant-forest/Rules/PlantingForest';
import SharedJob from '@civ-clone/core-unit/Rules/SharedJob';
import SharedWork, { WorkSharing } from '@civ-clone/core-unit/Rules/SharedWork';

/** The terrain jobs of Civilization I's Settlers, by the busy rule of each. */
export const terrainJobs: (typeof Busy)[] = [
  BuildingFortress,
  BuildingIrrigation,
  BuildingMine,
  BuildingRailroad,
  BuildingRoad,
  CleaningPollution,
  ClearingForest,
  ClearingJungle,
  ClearingSwamp,
  PlantingForest,
];

/**
 * Settlers on a tile put their work on the same job together (civ-clone/web-renderer#1059). What they have done stays
 *  with whoever is still at the job, so it's never done later for having been helped. v474.05's each do the whole job themselves, and the rest stop once
 *  one of them has done it (`CONTROL.C`:487, :522, :558).
 *
 * Settlers given another job, or sent elsewhere, start it afresh, as v474.05's do here.
 */
export const getRules = (
  unitRegistry: UnitRegistry = unitRegistryInstance
): (SharedJob | SharedWork)[] => [
  new SharedJob(
    SHARED_JOBS_RULE,
    new Criterion((BusyRule: typeof Busy): boolean =>
      terrainJobs.includes(BusyRule)
    ),
    new Effect((): boolean => true)
  ),
  new SharedWork(
    SHARED_WORK_RULE,
    new Effect((): WorkSharing => ({ keepsWork: false, units: unitRegistry }))
  ),
];

export default getRules;
