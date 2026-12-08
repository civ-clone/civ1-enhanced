"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const LeaderMet_1 = require("@civ-clone/base-unit-action-meet-with-leader/Rules/LeaderMet");
/**
 * A Diplomat's meeting with a leader, while `DIPLOMATS_MEET_AS_AT_BORDERS` is on: nothing is noted of it, so the talks
 * that follow are held as any meeting is. In the place of civ1-diplomacy's `unit/leader-met/audience`, which notes the
 * request so that the talks are an audience, as v474.05 holds them (civ-clone/web-renderer#1746). A rule set switches
 * rules, so the set needs one of its own to stand in that rule's place.
 */
const getRules = () => [
    new LeaderMet_1.default(RuleIds_1.DIPLOMAT_MEETING_RULE, new Effect_1.default(() => { })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=leaderMet.js.map