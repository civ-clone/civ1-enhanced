// The ids of this package's rules that another package is expected to name (civ-clone/web-renderer#954): a set that
//  supersedes one, or a host that switches or describes it. Imported, a rename breaks the other package's build.

/** A Hydro Plant may be built with Mountains or a River on or next to the city's square. */
export const HYDRO_PLANT_SITE_RULE =
  'civ1-enhanced:city/build/hydro-plant-site';

/** A barbarian leader killed by a civilization pays it his ransom, however he dies. */
export const RANSOM_RULE = 'civ1-enhanced:unit/destroyed/ransom';

/** A discovery that makes what a city is building obsolete drops the build. */
export const REVALIDATE_BUILDS_RULE =
  'civ1-enhanced:player/research-complete/revalidate-builds';

/** Selling an improvement drops a build in its city that needed it. */
export const DROP_BUILDS_NEEDING_SOLD_RULE =
  'civ1-enhanced:city-improvement/sold/drop-builds-that-needed-it';

/** Notes what a city has before it is sabotaged, for `DROP_BUILDS_NEEDING_SABOTAGED_RULE`. */
export const NOTE_SABOTAGED_RULE =
  'civ1-enhanced:unit/city-sabotaged/note-improvements';

/** An improvement sabotaged drops a build in its city that needed it. */
export const DROP_BUILDS_NEEDING_SABOTAGED_RULE =
  'civ1-enhanced:unit/city-sabotaged/drop-builds-that-needed-them';

/** Notes what a city has before its yields are processed, for `DROP_BUILDS_NEEDING_UNSUPPORTED_RULE`. */
export const NOTE_UNSUPPORTED_RULE =
  'civ1-enhanced:city/process-yield/note-improvements';

/** An improvement lost as its city's yields are processed (its upkeep unpaid) drops a build that needed it. */
export const DROP_BUILDS_NEEDING_UNSUPPORTED_RULE =
  'civ1-enhanced:city/process-yield/drop-builds-that-needed-them';

/** Completing something drops the player's builds it now excludes, as the Hoover Dam does plants. */
export const DROP_EXCLUDED_BUILDS_COMPLETE_RULE =
  'civ1-enhanced:city/building-complete/drop-excluded-builds';

/** Capturing a city drops the captor's builds that what it holds now excludes, as the Hoover Dam does plants. */
export const DROP_EXCLUDED_BUILDS_CAPTURED_RULE =
  'civ1-enhanced:city/captured/drop-excluded-builds';

/** Every rule of `OBSOLETE_BUILDS`, in the order they are registered. */
export const OBSOLETE_BUILDS_RULES = [
  REVALIDATE_BUILDS_RULE,
  DROP_BUILDS_NEEDING_SOLD_RULE,
  NOTE_SABOTAGED_RULE,
  DROP_BUILDS_NEEDING_SABOTAGED_RULE,
  NOTE_UNSUPPORTED_RULE,
  DROP_BUILDS_NEEDING_UNSUPPORTED_RULE,
  DROP_EXCLUDED_BUILDS_COMPLETE_RULE,
  DROP_EXCLUDED_BUILDS_CAPTURED_RULE,
];

/** A city the human captures stops building what it was, and the human chooses. */
export const CLEAR_CAPTURED_BUILD_RULE =
  'civ1-enhanced:city/captured/clear-build';

/** Every city may pollute a square around it each turn. */
export const POLLUTION_RULE = 'civ1-enhanced:city/process-yield/pollution';

/** A barbarian city builds any attacking land unit two civilizations can build. */
export const RAIDERS_ONLY_RULE = 'civ1-enhanced:city/build/raiders-only';

/** Each turn any civilization's city may see an uprising of barbarians nearby. */
export const LAND_UPRISING_RULE = 'civ1-enhanced:turn/start/land-uprising';

/**
 * No city disaster is drawn (civ-clone/web-renderer#150). It does nothing itself: it is what holds `NO_CITY_DISASTERS`
 * in force, as a set supersedes only while a rule beneath it is registered and on.
 */
export const NO_DISASTER_RULE = 'civ1-enhanced:turn/start/no-disaster';

/**
 * No Wonder is given to a computer player (civ-clone/web-renderer#174). It does nothing itself: it is what holds
 * `COMPUTER_PLAYERS_BUILD_WONDERS` in force, as a set supersedes only while a rule beneath it is registered and on.
 */
export const NO_COMPUTER_WONDER_RULE =
  'civ1-enhanced:turn/start/no-computer-wonder';

/** Every other leader is pacified towards the owner of the United Nations, a computer player's too. */
export const UNITED_NATIONS_PACIFIED_RULE =
  'civ1-enhanced:player/pacified/united-nations';

/** A Diplomat takes any advance it can, each as likely as the next. */
export const STEAL_RULE = 'civ1-enhanced:unit/technology-stolen/steal';

/** Every city near a nuclear detonation loses half its size, but one with SDI Defense. */
export const HALVE_CITIES_RULE = 'civ1-enhanced:unit/detonated/halve-cities';

/** A unit that changes sides keeps its veteran status, and otherwise arrives as a new unit would. */
export const KEEP_VETERAN_RULE = 'civ1-enhanced:unit/transferred/keep-veteran';

/** A city of size 1 doesn't complete Settlers until it is size 2. */
export const SETTLERS_WAIT_RULE =
  'civ1-enhanced:city/hold/settlers-until-size-two';

/** An advance costs its tier's weight times the rate, whatever its player knows. */
export const TIERED_COST_RULE = 'civ1-enhanced:research/cost/by-tier';

/** A civilization's age is that of the latest research tier it knows an advance of (civ-clone/web-renderer#1076). */
export const AGE_BY_TIER_RULE = 'civ1-enhanced:research/age/by-tier';

/** A civilization added tells of no age for what it is given, until the next turn starts. */
export const AGES_JOINED_RULE = 'civ1-enhanced:player/added/hold-ages';

/** As a turn starts, the civilizations added before it tell of their ages. */
export const AGES_SETTLED_RULE = 'civ1-enhanced:turn/start/settle-ages';

/** An advance gained that starts a new age for its player reaches it. */
export const REACH_AGE_RULE = 'civ1-enhanced:research/complete/reach-age';

/** A player reaching an age is told to the engine's listeners (`player:age-reached`). */
export const AGE_REACHED_RULE = 'civ1-enhanced:player/age-reached/emit';

/** The rate of research cost is multiplied by the player's age's (civ-clone/web-renderer#1077). */
export const RATE_MULTIPLIER_BY_AGE_RULE =
  'civ1-enhanced:research/rate-multiplier/by-age';

/** The rate rises when the leader is ahead of schedule, for a player in the Renaissance or later. */
export const CATCH_UP_FROM_RENAISSANCE_RULE =
  'civ1-enhanced:research/catch-up/from-renaissance';

/** A player is counted as knowing every advance it knows, those it started with too (civ-clone/web-renderer#973). */
export const EVERY_ADVANCE_COUNT_RULE =
  'civ1-enhanced:research/advance-count/every-advance-known';

/**
 * Answers `civ1-barbarians`' activity level (`Activity`) with the level chosen in `BARBARIAN_ACTIVITY_LEVEL`
 *  (civ-clone/web-renderer#1008): the only rule of this package that does.
 */
export const BARBARIAN_ACTIVITY_RULE = 'civ1-enhanced:barbarians/activity';

/** Settlers may build a Railroad on a city's square (civ-clone/web-renderer#1029). A `BuildOnCitySquare` rule. */
export const RAILROAD_IN_CITIES_RULE =
  'civ1-enhanced:tile-improvement/build-on-city-square/railroad';

/**
 * A land unit moves for nothing between two squares that both have a Railroad (civ-clone/web-renderer#1029). A
 * `MovementCost` rule.
 */
export const RAILROAD_ON_BOTH_SQUARES_RULE =
  'civ1-enhanced:unit/movement-cost/railroad-on-both-squares';

/**
 * Every unit moves for nothing along a railroad (civ-clone/web-renderer#1134): a `FreeRailroadMove` rule that answers
 * `true`, so the set has a rule of its own to switch.
 */
export const RAILROAD_FOR_EVERYONE_RULE =
  'civ1-enhanced:unit/free-railroad-move/everyone';

/**
 * The Colossus, the Lighthouse, Magellan's Expedition and Darwin's Voyage are only built in a coastal city
 *  (civ-clone/web-renderer#847): one rule each, as each has a requirement entry of its own, held by its rule's id.
 */
export const COASTAL_WONDER_RULES = {
  Colossus: 'civ1-enhanced:city/build/coastal-wonder/colossus',
  Lighthouse: 'civ1-enhanced:city/build/coastal-wonder/lighthouse',
  MagellansExpedition:
    'civ1-enhanced:city/build/coastal-wonder/magellans-expedition',
  DarwinsVoyage: 'civ1-enhanced:city/build/coastal-wonder/darwins-voyage',
};

/** An empire splits when it outranks whoever took its capital, a person's empire too. */
export const CIVIL_WAR_OUTRANKS_CAPTOR_RULE =
  'civ1-enhanced:civil-war/outranks-captor';

/** Every player pays their city improvements' upkeep, a computer player too. */
export const EVERYONE_PAYS_UPKEEP_RULE =
  'civ1-enhanced:player/pays-upkeep/everyone';

/** A Diplomat's meeting with a leader is held as any meeting: no audience is noted. */
export const DIPLOMAT_MEETING_RULE = 'civ1-enhanced:unit/leader-met/meeting';

/** Any unit beside another player's empty city meets the city's owner. */
export const TALKS_BEFORE_AN_EMPTY_CITY_RULE =
  'civ1-enhanced:unit/meets/empty-city';

/** A Diplomat's audience restarts the meeting clock, as any meeting does. */
export const AUDIENCE_RESTARTS_CLOCK_RULE =
  'civ1-enhanced:negotiation/restarts-clock/audience';

/** A person's new city starts on the best defender it can build. */
export const BEST_DEFENDER_FIRST_RULE =
  'civ1-enhanced:city/created/best-defender-first';

/** A new city is given nothing to build. */
export const NO_FIRST_BUILD_RULE = 'civ1-enhanced:city/created/no-first-build';

/** A finished unit isn't built again. */
export const NO_REPEAT_RULE = 'civ1-enhanced:city/building-complete/no-repeat';

/** Any unit, a ship or an aircraft too, makes contact with the owners of the units and cities beside it. */
export const CONTACT_BY_ANY_UNIT_RULE =
  'civ1-enhanced:unit/makes-contact/any-unit';

/** Any unit, a ship or an aircraft too, meets the owners of the units beside it, wherever they stand. */
export const TALKS_BY_ANY_UNIT_RULE = 'civ1-enhanced:unit/meets/any-unit';

/** Which jobs Settlers may do together: terrain work. */
export const SHARED_JOBS_RULE = 'civ1-enhanced:unit/shared-job/terrain-work';

/** Settlers on a tile put their work on the same job together. */
export const SHARED_WORK_RULE = 'civ1-enhanced:unit/shared-work';
