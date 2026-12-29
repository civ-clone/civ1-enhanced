"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const RuleSets_1 = require("./RuleSets");
const RuleIds_1 = require("./RuleIds");
const RuleIds_2 = require("@civ-clone/civ1-city-improvement/RuleIds");
const RuleIds_3 = require("@civ-clone/civ1-barbarians/RuleIds");
const core_game_1 = require("@civ-clone/core-game");
const RuleIds_4 = require("@civ-clone/civ1-city/RuleIds");
const RuleSet_1 = require("@civ-clone/core-rule/RuleSet");
const build_1 = require("./Rules/City/build");
const captured_1 = require("./Rules/City/captured");
const gainedImprovements_1 = require("./Rules/City/gainedImprovements");
const lostImprovements_1 = require("./Rules/City/lostImprovements");
const processYield_1 = require("./Rules/City/processYield");
const Requirements_1 = require("./Requirements");
const researchComplete_1 = require("./Rules/Player/researchComplete");
const start_1 = require("./Rules/Turn/start");
const destroyed_1 = require("./Rules/Unit/destroyed");
// civ-clone/web-renderer#960
const RuleSets_2 = require("./RuleSets");
const RuleIds_5 = require("./RuleIds");
const RuleIds_6 = require("@civ-clone/civ1-unit/RuleIds");
const RuleIds_7 = require("@civ-clone/civ1-wonder/RuleIds");
const pacified_1 = require("./Rules/Player/pacified");
const detonated_1 = require("./Rules/Unit/detonated");
const technologyStolen_1 = require("./Rules/Unit/technologyStolen");
const transferred_1 = require("./Rules/Unit/transferred");
// civ-clone/web-renderer#959
const RuleSets_3 = require("./RuleSets");
const RuleIds_8 = require("./RuleIds");
const hold_1 = require("./Rules/City/hold");
// civ-clone/web-renderer#1072
const RuleIds_9 = require("@civ-clone/civ1-science/RuleIds");
const RuleSets_4 = require("./RuleSets");
const RuleIds_10 = require("./RuleIds");
const cost_1 = require("./Rules/Research/cost");
// civ-clone/web-renderer#1076
const RuleIds_11 = require("./RuleIds");
const RuleSets_5 = require("./RuleSets");
const age_1 = require("./Rules/Research/age");
// civ-clone/web-renderer#1077
const RuleIds_12 = require("./RuleIds");
const RuleIds_13 = require("@civ-clone/civ1-science/RuleIds");
const RuleSets_6 = require("./RuleSets");
const rateByAge_1 = require("./Rules/Research/rateByAge");
// civ-clone/web-renderer#973
const RuleIds_14 = require("@civ-clone/civ1-science/RuleIds");
const RuleIds_15 = require("./RuleIds");
const RuleSets_7 = require("./RuleSets");
const advanceCount_1 = require("./Rules/Research/advanceCount");
// civ-clone/web-renderer#1008
const RuleSets_8 = require("./RuleSets");
const BarbarianActivities_1 = require("./BarbarianActivities");
const RuleIds_16 = require("./RuleIds");
const activity_1 = require("./Rules/Barbarians/activity");
// civ-clone/web-renderer#1029
const RuleIds_17 = require("@civ-clone/civ1-unit/RuleIds");
const RuleIds_18 = require("./RuleIds");
const RuleSets_9 = require("./RuleSets");
const paysUpkeep_1 = require("./Rules/Player/paysUpkeep");
const railroadsForEveryone_1 = require("./Rules/Unit/railroadsForEveryone");
const railroadsInCities_1 = require("./Rules/Unit/railroadsInCities");
// civ-clone/web-renderer#1307
const terrain_changed_1 = require("@civ-clone/civ1-world/Rules/Tile/terrain-changed");
const feature_1 = require("@civ-clone/civ1-world/Rules/Terrain/feature");
const built_1 = require("@civ-clone/civ1-world/Rules/World/built");
const RuleSets_10 = require("./RuleSets");
// civ-clone/web-renderer#1630, #655
const RuleIds_19 = require("@civ-clone/civ1-goody-hut/RuleIds");
const RuleSets_11 = require("./RuleSets");
const RuleIds_20 = require("./RuleIds");
const RuleIds_21 = require("@civ-clone/simple-ai-client/RuleIds");
const settles_here_1 = require("@civ-clone/simple-ai-client/Rules/Player/settles-here");
const RuleIds_22 = require("@civ-clone/civ1-city-disaster/RuleIds");
const RuleIds_23 = require("@civ-clone/civ1-game-end/RuleIds");
const outranksCaptor_1 = require("./Rules/CivilWar/outranksCaptor");
const action_1 = require("@civ-clone/civ1-goody-hut/Rules/GoodyHut/action");
const distribution_1 = require("@civ-clone/civ1-goody-hut/Rules/GoodyHut/distribution");
const built_2 = require("@civ-clone/civ1-goody-hut/Rules/World/built");
// civ-clone/web-renderer#1646
const added_1 = require("@civ-clone/civ1-science/Rules/Player/added");
const RuleSets_12 = require("./RuleSets");
// civ-clone/web-renderer#1746
const RuleSets_13 = require("./RuleSets");
const RuleIds_24 = require("@civ-clone/civ1-diplomacy/RuleIds");
const RuleIds_25 = require("./RuleIds");
const leaderMet_1 = require("./Rules/Unit/leaderMet");
const RuleIds_26 = require("@civ-clone/civ1-player/RuleIds");
// civ-clone/web-renderer#733
const RuleSets_14 = require("./RuleSets");
// civ-clone/web-renderer#1797
const RuleSets_15 = require("./RuleSets");
const RuleIds_27 = require("@civ-clone/civ1-diplomacy/RuleIds");
const RuleIds_28 = require("./RuleIds");
const restartsClock_1 = require("./Rules/Negotiation/restartsClock");
const RuleIds_29 = require("./RuleIds");
const meets_1 = require("./Rules/Unit/meets");
const makesContact_1 = require("./Rules/Unit/makesContact");
const RuleSets_16 = require("./RuleSets");
const RuleIds_30 = require("./RuleIds");
const RuleIds_31 = require("@civ-clone/civ1-diplomacy/RuleIds");
const RuleIds_32 = require("@civ-clone/civ1-diplomacy/RuleIds");
const RuleSets_17 = require("./RuleSets");
const RuleIds_33 = require("./RuleIds");
const meetsAnyUnit_1 = require("./Rules/Unit/meetsAnyUnit");
const RuleIds_34 = require("@civ-clone/civ1-unit/RuleIds");
const RuleSets_18 = require("./RuleSets");
const RuleIds_35 = require("./RuleIds");
const buildRules_1 = require("./Rules/City/buildRules");
// civ-clone/web-renderer#1059
const RuleSets_19 = require("./RuleSets");
const RuleIds_36 = require("./RuleIds");
const sharedWork_1 = require("./Rules/Unit/sharedWork");
const ruleSetStarts_1 = require("./ruleSetStarts");
const register = (game) => {
    // The ids superseded are imported from their packages, so renaming one breaks this build rather than leaving both
    //  rules running. The sets before their rules, so each rule is switched as it arrives. Every set is on as it comes
    //  (civ-clone/web-renderer#1814), but new cities building nothing (Dom, 2026-12-09). A set of its own for each game,
    //  as a game may add to its sets.
    game.ruleSets.register(new RuleSet_1.default(RuleSets_1.ENHANCED, new RuleSet_1.default(RuleSets_1.HYDRO_PLANT_SITE, { supersedes: [RuleIds_2.HYDRO_PLANT_SITE_RULE] }, RuleIds_1.HYDRO_PLANT_SITE_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_LEADER_RANSOM, { supersedes: [RuleIds_3.RANSOM_RULE] }, RuleIds_1.RANSOM_RULE), 
    // Rules added to Civ1's, so nothing to supersede: switched off, v474.05's play is what is left.
    new RuleSet_1.default(RuleSets_1.OBSOLETE_BUILDS, ...RuleIds_1.OBSOLETE_BUILDS_RULES), 
    // Only the human's capture: v474.05 already has a computer player choose again, as `civ1-city`'s rule does.
    new RuleSet_1.default(RuleSets_1.CAPTURED_CITY_BUILD, { supersedes: [RuleIds_4.KEEP_BUILD_RULE] }, RuleIds_1.CLEAR_CAPTURED_BUILD_RULE), new RuleSet_1.default(RuleSets_1.POLLUTION_IN_EVERY_CITY, { supersedes: [RuleIds_2.POLLUTION_RULE] }, RuleIds_1.POLLUTION_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_CITY_BUILDS, { supersedes: [RuleIds_3.RAIDERS_ONLY_RULE] }, RuleIds_1.RAIDERS_ONLY_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_UPRISINGS, { supersedes: [RuleIds_3.LAND_UPRISING_RULE] }, RuleIds_1.LAND_UPRISING_RULE), 
    // civ-clone/web-renderer#960: two as play was, and two new.
    new RuleSet_1.default(RuleSets_2.UNITED_NATIONS_STOPS_COMPUTER_WARS, { supersedes: [RuleIds_7.UNITED_NATIONS_PACIFIED_RULE] }, RuleIds_5.UNITED_NATIONS_PACIFIED_RULE), new RuleSet_1.default(RuleSets_2.EVEN_ADVANCE_STEALING, { supersedes: [RuleIds_6.STEAL_RULE] }, RuleIds_5.STEAL_RULE), new RuleSet_1.default(RuleSets_2.SDI_DEFENSE_SPARES_CITIES, { supersedes: [RuleIds_6.HALVE_CITIES_RULE] }, RuleIds_5.HALVE_CITIES_RULE), new RuleSet_1.default(RuleSets_2.DEFECTORS_STAY_VETERAN, { supersedes: [RuleIds_6.START_AFRESH_RULE] }, RuleIds_5.KEEP_VETERAN_RULE), 
    // civ-clone/web-renderer#959. On Chieftain, v474.05's rule holds the same build in a smaller set of cities:
    //  superseded, so a held build gives one reason, this one. With it on, `civ1-unit`'s rule that removes a size-1
    //  city for its Settlers is never reached, so it needn't be superseded too.
    new RuleSet_1.default(RuleSets_3.SETTLERS_WAIT_FOR_SIZE_TWO, { supersedes: [RuleIds_6.CHIEFTAIN_SETTLERS_RULE] }, RuleIds_8.SETTLERS_WAIT_RULE), 
    // civ-clone/web-renderer#1072
    new RuleSet_1.default(RuleSets_4.FIXED_RESEARCH_COSTS, { supersedes: [RuleIds_9.COST_RULE] }, RuleIds_10.TIERED_COST_RULE), 
    // civ-clone/web-renderer#1076: rules added to Civ1's, so nothing to supersede.
    new RuleSet_1.default(RuleSets_5.AGES, RuleIds_11.AGE_BY_TIER_RULE, RuleIds_11.AGES_JOINED_RULE, RuleIds_11.AGES_SETTLED_RULE, RuleIds_11.REACH_AGE_RULE, RuleIds_11.AGE_REACHED_RULE), 
    // civ-clone/web-renderer#1077
    new RuleSet_1.default(RuleSets_6.RESEARCH_COST_BY_AGE, {
        supersedes: [RuleIds_13.RATE_MULTIPLIER_RULE, RuleIds_13.CATCH_UP_RULE],
    }, RuleIds_12.RATE_MULTIPLIER_BY_AGE_RULE, RuleIds_12.CATCH_UP_FROM_RENAISSANCE_RULE), 
    // civ-clone/web-renderer#973: today's count, so on to start with.
    new RuleSet_1.default(RuleSets_7.STARTING_ADVANCES_COUNT, { supersedes: [RuleIds_14.ADVANCE_COUNT_RULE] }, RuleIds_15.EVERY_ADVANCE_COUNT_RULE), 
    // civ-clone/web-renderer#1008: a choice can't start off, and a set switched off doesn't reach into one, so the set
    //  holds the one rule that answers with the level, and the choice beneath it only says which.
    new RuleSet_1.default(RuleSets_8.BARBARIAN_ACTIVITY, RuleIds_16.BARBARIAN_ACTIVITY_RULE, new RuleSet_1.default(RuleSets_8.BARBARIAN_ACTIVITY_LEVEL, { exclusive: true, default: BarbarianActivities_1.DEFAULT_MEMBER }, ...BarbarianActivities_1.MEMBERS)), 
    // civ-clone/web-renderer#1029: today's railroads, so on to start with.
    new RuleSet_1.default(RuleSets_9.RAILROADS_IN_CITIES, {
        supersedes: [
            RuleIds_17.NO_RAILROAD_IN_CITIES_RULE,
            RuleIds_17.RAILROAD_MOVEMENT_RULE,
        ],
    }, RuleIds_18.RAILROAD_IN_CITIES_RULE, RuleIds_18.RAILROAD_ON_BOTH_SQUARES_RULE), 
    // civ-clone/web-renderer#1134: today's railroads, for everyone, so on to start with (Dom, 2026-12-06).
    new RuleSet_1.default(RuleSets_9.RAILROADS_FOR_EVERYONE, { supersedes: [RuleIds_17.RAILROAD_BY_HAND_RULE] }, RuleIds_18.RAILROAD_FOR_EVERYONE_RULE), 
    // civ-clone/web-renderer#1059: rules added to Civ1's, so nothing to supersede. On to start with (Dom, 2026-12-28).
    new RuleSet_1.default(RuleSets_19.SETTLERS_WORK_TOGETHER, RuleIds_36.SHARED_JOBS_RULE, RuleIds_36.SHARED_WORK_RULE), 
    // civ-clone/web-renderer#847: rules added to Civ1's, so nothing to supersede. Not a Civ1 rule, but on to start
    //  with (Dom, 2026-12-05).
    new RuleSet_1.default(RuleSets_9.COASTAL_WONDERS, ...Object.values(RuleIds_18.COASTAL_WONDER_RULES)), 
    // civ-clone/web-renderer#1307: today's special resources, rolled at random, so on to start with (Dom,
    //  2026-12-06). civ1-world's own rules, which it no longer registers, in place of its patterned ones.
    new RuleSet_1.default(RuleSets_10.RANDOM_SPECIAL_RESOURCES, { supersedes: [built_1.PATTERNED_FEATURES, terrain_changed_1.PATTERNED_TERRAIN_CHANGED] }, ...Object.keys(feature_1.FEATURE_RULES), terrain_changed_1.FOREST_TO_PLAINS, terrain_changed_1.TO_FOREST, terrain_changed_1.TO_GRASSLAND, terrain_changed_1.WARMED), 
    // civ-clone/web-renderer#1630: today's huts, placed at random, so on to start with (Dom, 2026-12-06).
    //  civ1-goody-hut's own rules, which it no longer registers, in place of its patterned one.
    new RuleSet_1.default(RuleSets_11.RANDOM_HUTS, { supersedes: [RuleIds_19.PATTERNED_HUTS_RULE] }, RuleIds_19.RANDOM_HUTS_RULE, ...Object.values(RuleIds_19.DISTRIBUTION_RULES)), 
    // civ-clone/web-renderer#655: today's odds, any outcome a hut can give, each as likely, so on to start with (Dom,
    //  2026-12-06). civ1-goody-hut's own rules, which it no longer registers, in place of its four slots.
    new RuleSet_1.default(RuleSets_11.ANY_HUT_OUTCOME, { supersedes: Object.values(RuleIds_19.SLOT_RULES) }, ...Object.values(RuleIds_19.ANY_OUTCOME_RULES)), 
    // civ-clone/web-renderer#150: no city disasters, as the game had none before, on to start with, in place of
    //  v474.05's (civ1-city-disaster's).
    new RuleSet_1.default(RuleSets_11.NO_CITY_DISASTERS, { supersedes: RuleIds_22.DISASTER_RULES }, RuleIds_20.NO_DISASTER_RULE), 
    // civ-clone/web-renderer#174: the computer players build their own Wonders, as they always have, on to start
    //  with (Dom, 2026-12-07), in place of v474.05's, who are given theirs and build none (civ1-wonder's).
    new RuleSet_1.default(RuleSets_11.COMPUTER_PLAYERS_BUILD_WONDERS, { supersedes: [RuleIds_7.COMPUTER_WONDER_RULE, RuleIds_7.COMPUTER_BUILDS_NO_WONDER_RULE] }, RuleIds_20.NO_COMPUTER_WONDER_RULE), 
    // civ-clone/web-renderer#174: a computer player settling up against a person's city keeps 4 squares off, on to
    //  start with (Dom, 2026-12-07), in place of v474.05's, which settles as near as 2 (simple-ai-client's). The
    //  rule is simple-ai-client's own, which it leaves for a rule set to register.
    new RuleSet_1.default(RuleSets_11.CROWDING_KEEPS_CITY_SPACING, { supersedes: [RuleIds_21.CROWDS_PERSON_RULE] }, RuleIds_21.CROWDS_PERSON_SPACED_RULE), 
    // civ-clone/web-renderer#125: an empire splits when it outranks whoever took its capital, a person's too, on to
    //  start with (Dom, 2026-12-07), in place of v474.05's, where only a computer player's does, when it outranks
    //  the person playing (civ1-game-end's).
    new RuleSet_1.default(RuleSets_11.CIVIL_WAR_BY_CAPTOR, { supersedes: RuleIds_23.CIVIL_WAR_WHOSE_RULES }, RuleIds_20.CIVIL_WAR_OUTRANKS_CAPTOR_RULE), 
    // civ-clone/web-renderer#1670: upkeep charged to everyone. Off to start with (Dom, 2026-12-29; it was on from
    //  2026-12-08), so that the computer players have the gold to be a challenge. A rule added to
    //  civ1-city-improvement's, which charges only the person playing as v474.05 does, so nothing to supersede.
    new RuleSet_1.default(RuleSets_11.COMPUTER_PLAYERS_PAY_UPKEEP, { enabled: false }, RuleIds_20.EVERYONE_PAYS_UPKEEP_RULE), 
    // civ-clone/web-renderer#1646: today's random starting advances, so on to start with (Dom, 2026-12-08), in place
    //  of v474.05's help for the poorer starts (civ1-player's). The rule is civ1-science's own, which it no longer
    //  registers.
    new RuleSet_1.default(RuleSets_12.RANDOM_STARTING_ADVANCES, { supersedes: [RuleIds_26.START_HANDICAP_RULE] }, added_1.STARTING_ADVANCES_RULE), 
    // civ-clone/web-renderer#1746: today's meeting with a leader, so on to start with (Dom, 2026-12-08). It only
    //  stands in the place of civ1-diplomacy's rule: without the Diplomat's request noted, the meeting is held as
    //  any other.
    new RuleSet_1.default(RuleSets_13.DIPLOMATS_MEET_AS_AT_BORDERS, { supersedes: [RuleIds_24.DIPLOMAT_AUDIENCE_RULE] }, RuleIds_25.DIPLOMAT_MEETING_RULE), 
    // civ-clone/web-renderer#733: ours, and on to start with (Dom, 2026-12-08). A rule added to the meetings
    //  there are, so nothing to supersede.
    new RuleSet_1.default(RuleSets_14.TALKS_BEFORE_AN_EMPTY_CITY, RuleIds_29.TALKS_BEFORE_AN_EMPTY_CITY_RULE), 
    // civ-clone/web-renderer#1811: contact by any unit, as play was, so on to start with (Dom, 2026-12-11). Stands in
    //  the place of civ1-diplomacy's v474.05 rule, where only a land unit on land makes contact.
    new RuleSet_1.default(RuleSets_16.CONTACT_BY_ANY_UNIT, { supersedes: [RuleIds_31.CONTACT_ON_LAND_RULE] }, RuleIds_30.CONTACT_BY_ANY_UNIT_RULE), 
    // civ-clone/web-renderer#1811: talks by any unit, on to start with (Dom, 2026-12-11). Stands in the place of both
    //  of civ1-diplomacy's v474.05 rules, where only a land unit on land meets a unit on land that isn't an aircraft.
    new RuleSet_1.default(RuleSets_17.TALKS_BY_ANY_UNIT, { supersedes: [RuleIds_32.MEETS_ON_LAND_RULE, RuleIds_32.MEETS_NEIGHBOURS_RULE] }, RuleIds_33.TALKS_BY_ANY_UNIT_RULE), 
    // civ-clone/web-renderer#1797: ours, and on to start with (Dom, 2026-12-09). Stands in the place of
    //  civ1-diplomacy's rule that an audience leaves the meeting clock as it was.
    new RuleSet_1.default(RuleSets_15.AUDIENCES_RESTART_CLOCK, { supersedes: [RuleIds_27.RESTARTS_CLOCK_RULE] }, RuleIds_28.AUDIENCE_RESTARTS_CLOCK_RULE), 
    // civ-clone/web-renderer#1813: the build options that were a browser's, as rules saved with the game. A new city
    //  starts on a defender, as v474.05's does, unless this is switched on (Dom, 2026-12-09).
    new RuleSet_1.default(RuleSets_18.NEW_CITIES_BUILD_NOTHING, {
        enabled: false,
        supersedes: [
            RuleIds_34.FIRST_BUILD_DEFENDER_RULE,
            RuleIds_35.BEST_DEFENDER_FIRST_RULE,
        ],
    }, RuleIds_35.NO_FIRST_BUILD_RULE), 
    // civ-clone/web-renderer#1908: the best defender first, Spearmen with Bronze Working, as play was, so on to start
    //  with (Dom, 2026-12-10). Stands in the place of civ1-unit's v474.05 three; `NEW_CITIES_BUILD_NOTHING` stands in
    //  the place of both.
    new RuleSet_1.default(RuleSets_18.BEST_DEFENDER_FIRST, { supersedes: [RuleIds_34.FIRST_BUILD_DEFENDER_RULE] }, RuleIds_35.BEST_DEFENDER_FIRST_RULE), 
    // And a city asks after each unit, as play was, unless this is switched off, when it builds the same unit again,
    //  as v474.05's does.
    new RuleSet_1.default(RuleSets_18.UNITS_DONT_REPEAT, { supersedes: [RuleIds_34.REPEAT_UNIT_RULE] }, RuleIds_35.NO_REPEAT_RULE)));
    // For saves made before a game with all of these off said so (civ-clone/web-renderer#2432).
    game.ruleSets.recordStarts(RuleSets_1.ENHANCED, '@civ-clone/civ1-enhanced', ruleSetStarts_1.ruleSetStarts);
    game.rules.register(
    // civ-clone/web-renderer#1813
    ...(0, buildRules_1.getNoFirstBuildRules)(), 
    // civ-clone/web-renderer#1908
    ...(0, buildRules_1.getBestDefenderFirstRules)(game.cityBuilds, game.clients), ...(0, buildRules_1.getNoRepeatRules)(), 
    // civ-clone/web-renderer#1746
    ...(0, leaderMet_1.default)(), ...(0, restartsClock_1.default)(), 
    // civ-clone/web-renderer#733
    ...(0, meets_1.default)(game), 
    // civ-clone/web-renderer#1811
    ...(0, makesContact_1.default)(game), ...(0, meetsAnyUnit_1.default)(game), 
    // civ-clone/web-renderer#1059
    ...(0, sharedWork_1.default)(game.units), ...(0, build_1.default)(game), ...(0, captured_1.default)(game), ...(0, processYield_1.default)(game), ...(0, researchComplete_1.default)(game), ...(0, start_1.default)(game), ...(0, start_1.getNoComputerWonderRules)(), ...(0, settles_here_1.getSpacedRules)(game.difficulty, game.clients, game.playerResearch, game.rules, game.cities, game.terrainFeatures), ...(0, start_1.getNoDisasterRules)(), 
    // civ-clone/web-renderer#125
    ...(0, outranksCaptor_1.default)(game), 
    // civ-clone/web-renderer#1670
    ...(0, paysUpkeep_1.default)(), ...(0, destroyed_1.default)(game), 
    // civ-clone/web-renderer#960
    ...(0, pacified_1.default)(game), ...(0, technologyStolen_1.default)(game), ...(0, detonated_1.default)(game), ...(0, transferred_1.default)(game), 
    // civ-clone/web-renderer#959
    ...(0, hold_1.default)(game), 
    // What a city can no longer build for other reasons than a discovery: as it happens (civ-clone/web-renderer#965).
    ...(0, lostImprovements_1.default)(game), ...(0, gainedImprovements_1.default)(game), 
    // civ-clone/web-renderer#1072
    ...(0, cost_1.default)(game), 
    // civ-clone/web-renderer#1076
    ...(0, age_1.default)(game), 
    // civ-clone/web-renderer#1077
    ...(0, rateByAge_1.default)(game), 
    // civ-clone/web-renderer#973
    ...(0, advanceCount_1.default)(), 
    // civ-clone/web-renderer#1008
    ...(0, activity_1.default)(game), 
    // civ-clone/web-renderer#1029
    ...(0, railroadsInCities_1.default)(game), 
    // civ-clone/web-renderer#1134
    ...(0, railroadsForEveryone_1.default)(), 
    // civ-clone/web-renderer#1307: on the game’s own feature registry, drawing from the random source they always have.
    ...(0, feature_1.default)(game.terrainFeatures), ...(0, terrain_changed_1.getRandomFeatureRules)(game.terrainFeatures), 
    // civ-clone/web-renderer#1630: on the game's own registries and random source, as civ1-goody-hut registered them.
    ...(0, built_2.getRandomRules)(game.goodyHuts, game.rules), ...(0, distribution_1.default)(game.goodyHuts, game.rng), 
    // civ-clone/web-renderer#655
    ...(0, action_1.getAnyOutcomeRules)(game.playerResearch, game.cities, game.rules, game.playerTreasuries, game.rng), 
    // civ-clone/web-renderer#1646: on the game's own research and random source, as civ1-science registered it. This
    //  package loads before civ1-science, and the rule's low priority runs it once a player has its research.
    ...(0, added_1.getStartingAdvancesRules)(game.playerResearch, game.rng));
    // The entries for the Hydro Plant's site rule and the coastal Wonders' rules, which are written by hand: each in force
    //  while its rule is on, as the civilopedia and the reasons a city can't build something follow the rule with the
    //  entry's id.
    game.requirements.add(null, ...Requirements_1.describedRequirements);
};
exports.register = register;
// The plugin loader imports each package for this side effect, as it does `registerRules` elsewhere.
(0, exports.register)(core_game_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map