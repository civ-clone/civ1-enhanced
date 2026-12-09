"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const RestartsClock_1 = require("@civ-clone/civ1-diplomacy/Rules/Negotiation/RestartsClock");
/**
 * Every meeting restarts the meeting clock, a Diplomat's audience too, while `AUDIENCES_RESTART_CLOCK` is on. In the
 * place of civ1-diplomacy's `negotiation/restarts-clock/not-an-audience`, which leaves the clock as it was after an
 * audience, as v474.05 does (civ-clone/web-renderer#1797). A rule set switches rules, so the set needs one of its own
 * to stand in that rule's place.
 */
const getRules = () => [
    new RestartsClock_1.default(RuleIds_1.AUDIENCE_RESTARTS_CLOCK_RULE, new Effect_1.default(() => true)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=restartsClock.js.map