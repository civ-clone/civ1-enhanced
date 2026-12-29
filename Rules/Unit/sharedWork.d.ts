import { UnitRegistry } from '@civ-clone/core-unit/UnitRegistry';
import Busy from '@civ-clone/core-unit/Rules/Busy';
import SharedJob from '@civ-clone/core-unit/Rules/SharedJob';
import SharedWork from '@civ-clone/core-unit/Rules/SharedWork';
/** The terrain jobs of Civilization I's Settlers, by the busy rule of each. */
export declare const terrainJobs: (typeof Busy)[];
/**
 * Settlers on a tile put their work on the same job together (civ-clone/web-renderer#1059). What they have done stays
 *  with whoever is still at the job, so it's never done later for having been helped. v474.05's each do the whole job themselves, and the rest stop once
 *  one of them has done it (`CONTROL.C`:487, :522, :558).
 *
 * Settlers given another job, or sent elsewhere, start it afresh, as v474.05's do here.
 */
export declare const getRules: (
  unitRegistry?: UnitRegistry
) => (SharedJob | SharedWork)[];
export default getRules;
