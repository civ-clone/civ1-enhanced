"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = exports.terrainJobs = void 0;
const UnitRegistry_1 = require("@civ-clone/core-unit/UnitRegistry");
const BuildingFortress_1 = require("@civ-clone/base-unit-action-build-fortress/Rules/BuildingFortress");
const BuildingIrrigation_1 = require("@civ-clone/base-unit-action-build-irrigation/Rules/BuildingIrrigation");
const BuildingMine_1 = require("@civ-clone/base-unit-action-build-mine/Rules/BuildingMine");
const BuildingRailroad_1 = require("@civ-clone/base-unit-action-build-railroad/Rules/BuildingRailroad");
const BuildingRoad_1 = require("@civ-clone/base-unit-action-build-road/Rules/BuildingRoad");
const CleaningPollution_1 = require("@civ-clone/base-unit-action-clean-pollution/Rules/CleaningPollution");
const ClearingForest_1 = require("@civ-clone/base-unit-action-clear-forest/Rules/ClearingForest");
const ClearingJungle_1 = require("@civ-clone/base-unit-action-clear-jungle/Rules/ClearingJungle");
const ClearingSwamp_1 = require("@civ-clone/base-unit-action-clear-swamp/Rules/ClearingSwamp");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const RuleIds_1 = require("../../RuleIds");
const PlantingForest_1 = require("@civ-clone/base-unit-action-plant-forest/Rules/PlantingForest");
const SharedJob_1 = require("@civ-clone/core-unit/Rules/SharedJob");
const SharedWork_1 = require("@civ-clone/core-unit/Rules/SharedWork");
/** The terrain jobs of Civilization I's Settlers, by the busy rule of each. */
exports.terrainJobs = [
    BuildingFortress_1.default,
    BuildingIrrigation_1.default,
    BuildingMine_1.default,
    BuildingRailroad_1.default,
    BuildingRoad_1.default,
    CleaningPollution_1.default,
    ClearingForest_1.default,
    ClearingJungle_1.default,
    ClearingSwamp_1.default,
    PlantingForest_1.default,
];
/**
 * Settlers on a tile put their work on the same job together (civ-clone/web-renderer#1059): as each works, it takes over
 *  what the others have done and adds its own turn's. v474.05's each do the whole job themselves, and the rest stop once
 *  one of them has done it (`CONTROL.C`:487, :522, :558).
 *
 * Settlers given another job, or sent elsewhere, start it afresh, as v474.05's do here.
 */
const getRules = (unitRegistry = UnitRegistry_1.instance) => [
    new SharedJob_1.default(RuleIds_1.SHARED_JOBS_RULE, new Criterion_1.default((BusyRule) => exports.terrainJobs.includes(BusyRule)), new Effect_1.default(() => true)),
    new SharedWork_1.default(RuleIds_1.SHARED_WORK_RULE, new Effect_1.default(() => ({
        keepsWork: false,
        takesFrom: (unit, others) => others,
        units: unitRegistry,
    }))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=sharedWork.js.map