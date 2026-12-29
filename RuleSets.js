"use strict";
// The ids of the rule sets this package registers (civ-clone/web-renderer#954), for whatever switches them. Each is a
//  departure from v474.05, and all are beneath `ENHANCED`, so a game can switch them as one.
Object.defineProperty(exports, "__esModule", { value: true });
exports.SETTLERS_WORK_TOGETHER = exports.TALKS_BY_ANY_UNIT = exports.CONTACT_BY_ANY_UNIT = exports.UNITS_DONT_REPEAT = exports.NEW_CITIES_BUILD_NOTHING = exports.BEST_DEFENDER_FIRST = exports.AUDIENCES_RESTART_CLOCK = exports.TALKS_BEFORE_AN_EMPTY_CITY = exports.DIPLOMATS_MEET_AS_AT_BORDERS = exports.RANDOM_STARTING_ADVANCES = exports.COMPUTER_PLAYERS_PAY_UPKEEP = exports.CIVIL_WAR_BY_CAPTOR = exports.CROWDING_KEEPS_CITY_SPACING = exports.COMPUTER_PLAYERS_BUILD_WONDERS = exports.NO_CITY_DISASTERS = exports.ANY_HUT_OUTCOME = exports.RANDOM_HUTS = exports.RANDOM_SPECIAL_RESOURCES = exports.COASTAL_WONDERS = exports.RAILROADS_FOR_EVERYONE = exports.RAILROADS_IN_CITIES = exports.BARBARIAN_ACTIVITY_LEVEL = exports.BARBARIAN_ACTIVITY = exports.STARTING_ADVANCES_COUNT = exports.RESEARCH_COST_BY_AGE = exports.AGES = exports.FIXED_RESEARCH_COSTS = exports.SETTLERS_WAIT_FOR_SIZE_TWO = exports.DEFECTORS_STAY_VETERAN = exports.SDI_DEFENSE_SPARES_CITIES = exports.EVEN_ADVANCE_STEALING = exports.UNITED_NATIONS_STOPS_COMPUTER_WARS = exports.BARBARIAN_UPRISINGS = exports.BARBARIAN_CITY_BUILDS = exports.POLLUTION_IN_EVERY_CITY = exports.CAPTURED_CITY_BUILD = exports.OBSOLETE_BUILDS = exports.BARBARIAN_LEADER_RANSOM = exports.HYDRO_PLANT_SITE = exports.ENHANCED = void 0;
/** Every rule set of this package. */
exports.ENHANCED = 'civ1-enhanced';
/**
 * A Hydro Plant may be built with Mountains or a River on the city's own square too, as the manual's "on or near" has
 * it. Takes the place of `civ1-city-improvement`'s site rule while it is on. On to start with.
 */
exports.HYDRO_PLANT_SITE = 'civ1-enhanced:hydro-plant-site';
/**
 * A barbarian leader killed in a stack pays his ransom too, not only one who defends. Takes the place of
 * `civ1-barbarians`' ransom rule while it is on.
 */
exports.BARBARIAN_LEADER_RANSOM = 'civ1-enhanced:barbarian-leader-ransom';
/**
 * A city stops building what it can no longer build, and its player chooses again, as it happens: when a discovery
 * makes the item obsolete, when the city loses an improvement the item needs, or when its player gains something that
 * excludes it (the Hoover Dam, plants). Switched off, the city finishes it, as v474.05's does (civ-clone/web-renderer#693,
 * #965).
 */
exports.OBSOLETE_BUILDS = 'civ1-enhanced:obsolete-builds';
/**
 * A city the human captures stops building what it was, and the human chooses, as a computer player's capture does
 * (civ-clone/web-renderer#670). Takes the place of `civ1-city`'s rule that keeps the build while it is on.
 */
exports.CAPTURED_CITY_BUILD = 'civ1-enhanced:captured-city-build';
/**
 * Every city may pollute, not only the human's (civ-clone/web-renderer#32). Takes the place of
 * `civ1-city-improvement`'s pollution rule while it is on.
 */
exports.POLLUTION_IN_EVERY_CITY = 'civ1-enhanced:pollution-in-every-city';
/**
 * A barbarian city builds any attacking land unit two civilizations can build (civ-clone/web-renderer#27). Takes the
 * place of `civ1-barbarians`' build rule while it is on.
 */
exports.BARBARIAN_CITY_BUILDS = 'civ1-enhanced:barbarian-city-builds';
/**
 * An uprising may break out near any civilization's city, not only the human's (civ-clone/web-renderer#27). Takes the
 * place of `civ1-barbarians`' uprising rule while it is on.
 */
exports.BARBARIAN_UPRISINGS = 'civ1-enhanced:barbarian-uprisings';
/**
 * The United Nations pacifies every other leader towards its owner, a computer player's too, so computer players don't
 * go to war with its owner either (civ-clone/web-renderer#30). Takes the place of `civ1-wonder`'s United Nations rule
 * while it is on.
 */
exports.UNITED_NATIONS_STOPS_COMPUTER_WARS = 'civ1-enhanced:united-nations-stops-computer-wars';
/**
 * A Diplomat takes any advance it can, each as likely as the next (civ-clone/web-renderer#58). Takes the place of
 * `civ1-unit`'s steal rule while it is on.
 */
exports.EVEN_ADVANCE_STEALING = 'civ1-enhanced:even-advance-stealing';
/**
 * A city with SDI Defense keeps its size under a nuclear attack, as well as its units (civ-clone/web-renderer#129).
 * Takes the place of `civ1-unit`'s rule that halves the cities while it is on. On to start with.
 */
exports.SDI_DEFENSE_SPARES_CITIES = 'civ1-enhanced:sdi-defense-spares-cities';
/**
 * A unit that changes sides keeps its veteran status. Takes the place of `civ1-unit`'s rule that starts it afresh
 * while it is on. On to start with.
 */
exports.DEFECTORS_STAY_VETERAN = 'civ1-enhanced:defectors-stay-veteran';
/**
 * A city of size 1 holds Settlers until it is size 2, at every level, rather than being removed for them
 * (civ-clone/web-renderer#959). Takes the place of `civ1-unit`'s Chieftain rule while it is on.
 */
exports.SETTLERS_WAIT_FOR_SIZE_TWO = 'civ1-enhanced:settlers-wait-for-size-two';
/**
 * Each advance costs a fixed weight by its tier (`ResearchTiers`) times the rate, however many advances its player
 * knows, so a beeline to The Republic costs what learning steadily does (civ-clone/web-renderer#1072). Takes the place
 * of `civ1-science`'s cost by advances known while it is on. On to start with (Dom, 2026-12-05).
 */
exports.FIXED_RESEARCH_COSTS = 'civ1-enhanced:fixed-research-costs';
/**
 * Each civilization moves through eight ages as it learns, one for each research tier (`ResearchTiers`, `Ages`): it
 * enters an age with the first advance it gains of that tier, and is told so (civ-clone/web-renderer#1076). Rules
 * added to Civ1's, so nothing to supersede. On to start with (Dom, 2026-12-05).
 */
exports.AGES = 'civ1-enhanced:ages';
/**
 * The rate of research cost follows the player's age, from half in the first to three times in the eighth, in place of
 * doubling from AD, and its catch-up applies from the player's own Renaissance rather than for everyone from AD
 * (civ-clone/web-renderer#1077). With either research cost. Takes the place of `civ1-science`'s multiplier and
 * catch-up rules while it is on. On to start with (Dom, 2026-12-05).
 */
exports.RESEARCH_COST_BY_AGE = 'civ1-enhanced:research-cost-by-age';
/**
 * The advances a civilization started with count towards its research costs, its power ranking and its chance of
 * pollution, as every advance it knows does (civ-clone/web-renderer#973). v474.05 counts only those gained in play
 * (`tech_count`). Takes the place of `civ1-science`'s count while it is on, as the game always has. On to start with.
 * With `FIXED_RESEARCH_COSTS` on, as it starts, an advance's cost no longer depends on the count, so it then counts
 * towards the power ranking, pollution and the catch-up from the Renaissance.
 */
exports.STARTING_ADVANCES_COUNT = 'civ1-enhanced:starting-advances-count';
/**
 * How active the barbarians are, chosen from `BARBARIAN_ACTIVITY_LEVEL` (civ-clone/web-renderer#1008). Its rule answers
 * `civ1-barbarians`' activity level with the level chosen; switched off, nothing answers, and the barbarians are
 * v474.05's whatever is chosen. On to start with.
 */
exports.BARBARIAN_ACTIVITY = 'civ1-enhanced:barbarian-activity';
/** The choice of level beneath `BARBARIAN_ACTIVITY`: one member for each of `BarbarianActivities`' levels. */
exports.BARBARIAN_ACTIVITY_LEVEL = `${exports.BARBARIAN_ACTIVITY}/level`;
/**
 * Settlers may build a Railroad on a city's square, and a land unit moves for nothing only between two squares that
 * both have a Railroad, as the game always has (civ-clone/web-renderer#1029). v474.05 refuses a Railroad on a city's
 * square, and moves for nothing from a Railroad to any square with a Road, so into a city, or off the end of the line,
 * for nothing, and out of a city for a road move. Takes the place of `civ1-unit`'s two rules while it is on. On to
 * start with.
 */
exports.RAILROADS_IN_CITIES = 'civ1-enhanced:railroads-in-cities';
/**
 * Every unit moves for nothing along a railroad, a computer player's and one following a GoTo or a route order too, as
 * the game always has (civ-clone/web-renderer#1134). v474.05 gives it only to the human's units moved by hand, a
 * limitation of its time rather than a design. Takes the place of `civ1-unit`'s rule that refuses everyone else while
 * it is on. On to start with (Dom, 2026-12-06).
 */
exports.RAILROADS_FOR_EVERYONE = 'civ1-enhanced:railroads-for-everyone';
/**
 * The Colossus, the Lighthouse, Magellan's Expedition and Darwin's Voyage are only built in a coastal city, as Wonders
 * of the sea (civ-clone/web-renderer#847). v474.05 lets any city with the advance build them. Rules added to Civ1's, so
 * nothing to supersede. On to start with.
 */
exports.COASTAL_WONDERS = 'civ1-enhanced:coastal-wonders';
/**
 * Each terrain rolls for its special resource when it is made, and a Grassland or River for its Shield, as the game
 * always has, and a square's special follows it when Settlers change its terrain (civ-clone/web-renderer#1307).
 * v474.05 works them out from the square's position instead, the specials by a seed drawn for the game (civ1-world's
 * `lib/patterned`). Registers civ1-world's random rolls and the rules that carry a square's special onto its new terrain,
 * in place of civ1-world's patterned rules. On to start with.
 */
exports.RANDOM_SPECIAL_RESOURCES = 'civ1-enhanced:random-special-resources';
/**
 * Huts are placed at random, on 1 in 20 land squares and no nearer than 3 to another, as the game always has
 * (civ-clone/web-renderer#1630). v474.05 places them from the world's seed instead, as it does special resources
 * (civ1-goody-hut's `lib/patterned`). Registers civ1-goody-hut's random placement, in place of its patterned one. On to
 * start with (Dom, 2026-12-06).
 */
exports.RANDOM_HUTS = 'civ1-enhanced:random-huts';
/**
 * A hut gives one of the outcomes whose conditions hold, each as likely, as the game always has
 * (civ-clone/web-renderer#655). v474.05 rolls one of four slots, each as likely, and gives that slot's own fallback
 * when its outcome can't be had, so gold comes more often and an advance never after 1000 AD (civ1-goody-hut's four
 * slot rules). Registers civ1-goody-hut's outcomes, in place of its slots. On to start with (Dom, 2026-12-06).
 */
exports.ANY_HUT_OUTCOME = 'civ1-enhanced:any-hut-outcome';
/**
 * Cities are spared v474.05's disasters (civ1-city-disaster, civ-clone/web-renderer#150): earthquakes, plague, floods,
 * volcanoes, famine, fire, pirates and riots, most of which an improvement keeps away. The game had none before, so on
 * to start with, which keeps a Civ1 Enhanced game as it was. Unticked, or with the Enhanced rules unticked as a whole,
 * the original's disasters strike, as they do in a game with Civ1's own rules.
 */
exports.NO_CITY_DISASTERS = 'civ1-enhanced:no-city-disasters';
/**
 * The computer players build their own Wonders, as the game always has (civ-clone/web-renderer#174). v474.05's never
 * choose one: each turn one of their cities may simply be given a Wonder, the more often the higher the level
 * (civ1-wonder's `lib/computerWonder`). In place of both civ1-wonder's rules: the one that gives them, and the one
 * that keeps Wonders from the computer players' cities. On to start with (Dom, 2026-12-07).
 */
exports.COMPUTER_PLAYERS_BUILD_WONDERS = 'civ1-enhanced:computer-players-build-wonders';
/**
 * A computer player that settles up against a person's city keeps 4 squares off, a square less than its cities
 *  otherwise keep, as the game has since it began to (civ-clone/web-renderer#174). v474.05's settle as near as 2
 *  squares, on a site the better the nearer it is (simple-ai-client's `CROWDS_PERSON_RULE`), which this takes the
 *  place of with simple-ai-client's own rule for it. On to start with (Dom, 2026-12-07).
 */
exports.CROWDING_KEEPS_CITY_SPACING = 'civ1-enhanced:crowding-keeps-city-spacing';
/**
 * An empire splits in civil war when it outranks whoever took its capital, a person's empire too, as the manual has it
 *  (civ-clone/web-renderer#125). v474.05's splits only a computer player's, and only when it outranks the person
 *  playing, whoever took the capital (civ1-game-end's `CIVIL_WAR_WHOSE_RULES`), which this takes the place of. On to
 *  start with (Dom, 2026-12-07).
 */
exports.CIVIL_WAR_BY_CAPTOR = 'civ1-enhanced:civil-war-by-captor';
/**
 * Computer players pay their city improvements' upkeep, as a person does (civ-clone/web-renderer#1670). v474.05
 * charges only the person playing: a computer player's Barracks and Temples cost it nothing a turn
 * (civ1-city-improvement's rule, which this adds to: anyone a rule says pays, pays). Off to start with (Dom,
 * 2026-12-29), so that they have the gold to be a challenge; it was on before.
 */
exports.COMPUTER_PLAYERS_PAY_UPKEEP = 'civ1-enhanced:computer-players-pay-upkeep';
/**
 * Each civilization starts with up to three advances picked at random, as the game always has
 * (civ-clone/web-renderer#1646). v474.05 gives none: it scores each start instead, and makes a civilization on a poorer
 * one up to the best with a second Settlers and advances (civ1-player's start handicap), which this takes the place of,
 * so nobody is helped twice. Registers civ1-science's rule for the random advances, which it no longer registers
 * itself. On to start with (Dom, 2026-12-08).
 */
exports.RANDOM_STARTING_ADVANCES = 'civ1-enhanced:random-starting-advances';
/**
 * The meeting a Diplomat asks a leader for is held as a meeting at a border is, as the game always has
 * (civ-clone/web-renderer#1746). v474.05 holds it as an audience: a hostile leader throws the Diplomat out and declares
 * war, and a leader at peace offers the peace again, so that refusing it, with no Senate to overrule the refusal, ends
 * it. Takes the place of civ1-diplomacy's rule that notes the Diplomat's request. On to start with (Dom, 2026-12-08).
 */
exports.DIPLOMATS_MEET_AS_AT_BORDERS = 'civ1-enhanced:diplomats-meet-as-at-borders';
/**
 * Any unit beside another player's city with no units in it meets the city's owner, so the two may talk before the city
 * can be taken (civ-clone/web-renderer#733): a ship, an aircraft or a land unit carried at sea too
 * (civ-clone/web-renderer#1917). v474.05 meets only the owners of units next door, and an empty city is taken without
 * a word. A rule added to the meetings there are, so nothing to supersede. On to start with
 * (Dom, 2026-12-08).
 */
exports.TALKS_BEFORE_AN_EMPTY_CITY = 'civ1-enhanced:talks-before-an-empty-city';
/**
 * A Diplomat's audience restarts the wait before the next meeting, as any meeting does (civ-clone/web-renderer#1797).
 * v474.05 restarts it only for a meeting at a border. Takes the place of civ1-diplomacy's rule that leaves the wait
 * as it was after an audience. On to start with (Dom, 2026-12-09). It matters only while `DIPLOMATS_MEET_AS_AT_BORDERS`
 * is off: with that on, a Diplomat's meeting is no audience.
 */
exports.AUDIENCES_RESTART_CLOCK = 'civ1-enhanced:audiences-restart-clock';
/**
 * A person's new city starts on the best defender it can build (civ-clone/web-renderer#1908), Spearmen once they know
 * Bronze Working, as play was (#691). v474.05 starts it on Militia, Musketeers with Gunpowder or Riflemen with
 * Conscription (`CITY.C`), never Phalanx, so a city founded with Bronze Working starts on Warriors there. Takes the
 * place of civ1-unit's rule for that while it is on. On to start with (Dom, 2026-12-10), as play was. With
 * `NEW_CITIES_BUILD_NOTHING` on, a new city starts on nothing either way.
 */
exports.BEST_DEFENDER_FIRST = 'civ1-enhanced:best-defender-first';
/**
 * A new city starts on nothing and its player chooses (civ-clone/web-renderer#1813). v474.05 starts a person's new
 * city on a defender: Militia, Musketeers with Gunpowder, Riflemen with Conscription (`CITY.C`). Takes the place of
 * civ1-unit's rule for that while it is on, and of `BEST_DEFENDER_FIRST`'s. Off to start with (Dom, 2026-12-09), so a
 * new city builds a defender.
 */
exports.NEW_CITIES_BUILD_NOTHING = 'civ1-enhanced:new-cities-build-nothing';
/**
 * A city that finishes a unit asks its player what to build next (civ-clone/web-renderer#1813). v474.05 keeps a
 * person's city building the same unit, whatever it is (`CITYMGT.C`). Takes the place of civ1-unit's rule for that
 * while it is on. On to start with (Dom, 2026-12-09), as play was.
 */
exports.UNITS_DONT_REPEAT = 'civ1-enhanced:units-dont-repeat';
/**
 * Any unit makes contact with the players beside it: a ship or an aircraft too, wherever it is, and beside another
 * player's city as well as their units, an empty city included (civ-clone/web-renderer#1811), as play was. v474.05
 * makes contact only where a land unit on land meets a unit on land that isn't an aircraft (civ1-diplomacy's). Takes
 * the place of civ1-diplomacy's rule for that while it is on. On to start with (Dom, 2026-12-11).
 */
exports.CONTACT_BY_ANY_UNIT = 'civ1-enhanced:contact-by-any-unit';
/**
 * Any unit meets the players with a unit beside it, so the two may talk: a ship or an aircraft too, and whoever is
 * beside it, at sea or in the air as well (civ-clone/web-renderer#1811). v474.05 has only a land unit on land meet, and
 * only the owner of a unit on land that isn't an aircraft (civ1-diplomacy's). Takes the place of both of
 * civ1-diplomacy's rules for that while it is on, so with `CONTACT_BY_ANY_UNIT` off, a land unit on land makes contact
 * with whoever is beside it too, and two players whose ships meet may talk with no contact made. How often the two
 * may talk is still civ1-diplomacy's to say. On to start with (Dom, 2026-12-11).
 */
exports.TALKS_BY_ANY_UNIT = 'civ1-enhanced:talks-by-any-unit';
/**
 * Settlers on a tile doing the same job put their work together, so two finish it in half the time
 * (civ-clone/web-renderer#1059), as Civilization II's do. v474.05's each do the whole job themselves (`CONTROL.C`).
 * Rules added to Civ1's, so nothing to supersede. Computer players send a second Settlers to help where that's worth
 * more than a job of its own. On to start with (Dom, 2026-12-28).
 */
exports.SETTLERS_WORK_TOGETHER = 'civ1-enhanced:settlers-work-together';
//# sourceMappingURL=RuleSets.js.map