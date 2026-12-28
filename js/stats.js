/** Curated FSD streak stats (illustrative demo data).
 *  Company crash rates, the live mileage counter, and the FSD 15 intervention claim
 *  are different numbers. They stay labeled that way.
 *  Snapshot 2026-12-28. Not affiliated with Tesla. Always supervise FSD (Supervised).
 */

export const snapshotMeta = {
  asOf: '2026-12-28',
  asOfLabel: 'December 28, 2026',
  kind: 'Static snapshot',
  honesty:
    'Curated demo snapshot, not a live X feed and not an official Tesla product. Crash rates are Tesla’s latest quarterly Vehicle Safety Report. Cumulative miles are a reading of Tesla’s public counter. The FSD 15 “25×” line is Tesla’s critical-intervention claim and has no published baseline. Streak miles are owner-reported.',
  caveatsTitle: 'How to read these numbers',
  caveats: [
    'Crash rates and intervention rates are not the same. A major collision is an airbag or other non-reversible restraint. A critical intervention is a driver takeover Tesla has not defined in public.',
    'The 25× figure is a ratio with no published starting rate, no definition, and no test conditions. Multiplying a crowdsourced v14 interval by 25 is a hypothetical, not a v15 measurement.',
    'Tesla counts a collision as FSD if the system was on at any point in the five seconds before impact, and does not assign fault. The U.S. average is Tesla’s estimate.',
    'Community streak miles are self-reported. Long streaks are not a typical daily result. Parking and work zones still produce takeovers.',
    'FSD (Supervised) needs an attentive driver who is ready to intervene. A lower intervention rate is not permission to look away.',
  ],
};

/** Tesla / company-published framing. Crash rates stay separate from the v15 intervention claim. */
export const companyStats = [
  {
    id: 'fleet',
    label: 'Cumulative FSD miles',
    value: '19.5B',
    detail:
      'About 19.53 billion cumulative FSD (Supervised) miles on Tesla’s public counter on Dec 28, 2026, including about 7.8 billion city miles. Excludes China. The counter was adding roughly 45 million miles a day through late December.',
    source: 'Tesla Vehicle Safety Report counter',
    sourceUrl: 'https://www.tesla.com/fsd/safety',
    asOf: '2026-12-28',
    caveat:
      'A reading of Tesla’s live counter, which estimates pace. It is not the rolling 12-month collision window (that window was about 9.48 billion miles in the October rate update).',
  },
  {
    id: 'major',
    label: 'Miles / major collision',
    value: '6.0M',
    detail:
      '6,006,200 miles per major collision with FSD engaged, and 1,760,823 miles per minor collision. The window is 1,579 major collisions in 9.48 billion miles. Manual Teslas with active safety: 2,031,221 miles per major. U.S. average Tesla estimates: 660,164.',
    source: 'Tesla FSD Safety Report',
    sourceUrl: 'https://www.tesla.com/fsd/safety',
    asOf: '2026-10-27',
    caveat:
      'Latest quarterly rate. Tesla refreshes collision metrics about once a quarter; December coverage still cites this update. A major collision means an airbag or other restraint deployed. Not an intervention rate, and not a v15-only figure.',
  },
  {
    id: 'multiplier',
    label: 'Fewer major collisions',
    value: '~9×',
    detail:
      'Versus Tesla’s estimated U.S. average. The same chart is about 7× fewer minor collisions and about 6× fewer off-highway collisions. Versus a Tesla driven manually with active safety, the major-collision gap is about 3×, not 9×.',
    source: 'Tesla FSD Safety Report',
    sourceUrl: 'https://www.tesla.com/fsd/safety',
    asOf: '2026-10-27',
    caveat:
      'The 9× headline uses Tesla’s U.S. baseline. Like-for-like against newer Teslas is the smaller number. Not a guarantee for one driver or one trip.',
  },
  {
    id: 'software',
    label: 'Current supervised build',
    value: 'v15.2',
    detail:
      'FSD (Supervised) 15.2 first reached HW4 Model S, 3, X, Y, and Cybertruck on Dec 25, 2026 in software 2026.44.25.15. Still early access. HW3 stays on v14.3 Lite. The on-screen streak counter itself arrived in v14.3+.',
    source: 'FSD 15.2 release notes',
    sourceUrl: 'https://selfdrivingupdates.com/systems/tesla-fsd-supervised/versions/15-2/',
    asOf: '2026-12-25',
    caveat: 'Rollout is limited. Build, region, and hardware change what you actually have. Always supervised.',
  },
];

/** Tesla’s v15 intervention claim, kept off the crash-rate cards. */
export const v15Claim = {
  multiplier: '25×',
  multiplierLabel: 'Critical intervention rate',
  detail:
    'Tesla says the v15 vision encoder, shared with Robotaxi and Optimus and trained on millions of internet videos, improves the critical intervention rate by 25×.',
  contextValue: '1,000–1,400 mi',
  contextLabel: 'Crowdsourced v14 interval',
  contextDetail:
    'Miles between critical interventions on TeslaFSDTracker for v14, as reported in November 2026. Apply 25× and that range becomes a hypothetical 25,000–35,000 miles. That product is not a measured v15 rate.',
  fleetNote:
    'Tesla’s Phil Duan said the gain is hard to notice on one drive and shows up across millions of fleet miles.',
  source: 'FSD v15 release notes',
  sourceUrl: 'https://selfdrivingupdates.com/systems/tesla-fsd-supervised/versions/15-2/',
  contextSource: 'Forbes, citing TeslaFSDTracker',
  contextUrl:
    'https://www.forbes.com/sites/bradtempleton/2026/11/22/tesla-fsd-v15-offers-stunning-visualizations-that-distract-from-25x/',
};

/** Features in the v15 notes that target situations where drivers take over. */
export const v15Features = [
  {
    id: 'encoder',
    title: 'New vision encoder',
    cuts: 'Safety-critical cases',
    since: 'v15',
    detail:
      'Upgrades the network that turns camera images into a scene. Tesla credits it with the 25× critical-intervention claim and says it generalizes better.',
    limit:
      'No baseline is published. Treat 25× as a fleet claim, not as a reason to hesitate on this drive.',
  },
  {
    id: 'hazards',
    title: 'Hazard detection',
    cuts: 'Animals, debris, chains, potholes, water',
    since: 'v15',
    detail:
      'Better detection of road signs, small animals, road debris, chains, potholes, road detail, and deep standing water. Those were common “grab the wheel” moments.',
    limit:
      'Seeing a hazard is not the same as handling it. Take over if the car is not clearly going around it.',
  },
  {
    id: 'speed',
    title: 'Speed profiles and cameras',
    cuts: 'School zones, limits, weather, cameras',
    since: 'v15',
    detail:
      'Speed handling is tuned per driver profile, in school zones, at posted limits, and in bad weather. Speed Camera Slowdown brakes for cameras. Cancel twice at the same spot and the car remembers that location.',
    limit: 'Do not cancel a slowdown to protect a streak. Saved spots can be removed under Controls, Service, Manage Saved Locations.',
  },
  {
    id: 'nav',
    title: 'Learned navigation',
    cuts: 'Wrong-turn and reroute takeovers',
    since: 'v15',
    detail:
      'The start and end of a trip use a model trained on routes the fleet prefers. Tesla has described full-route coverage as later work.',
    limit: 'A popular route is not always your route. Correct it before the turn, not after you have already intervened.',
  },
  {
    id: 'parking',
    title: 'Parking history and Tap to Go',
    cuts: 'Lots, curbs, and garages',
    since: '15.2',
    detail:
      'The car uses your parking history and shows several spots. On 15.2, tap Reality View under 15 mph on roads signed 25 mph or slower to pick a spot, a curb pull-over, or a path out of a garage. Tap the holographic car to flip its orientation.',
    limit:
      'Parking is still the most reported streak breaker. If the spot is wrong, take over. Waiting it out for the counter is the failure mode.',
  },
  {
    id: 'reality',
    title: 'Reality View',
    cuts: 'Takeovers you can avoid by fixing the plan',
    since: 'v15',
    detail:
      'Replaces the old stack of model signals with one live view of the surroundings, and shows what FSD intends to do, at lower compute.',
    limit: 'The picture is the plan, not a promise. If the view and the road disagree, intervene.',
  },
  {
    id: 'rack',
    title: 'Bike Rack Mode',
    cuts: 'Hitch-accessory disengagements',
    since: 'v15',
    detail:
      'FSD and Autosteer can run with a bike rack or similar hitch accessory. The car pulls over near the destination and does not reverse. Autopark, Summon, and the backup chimes stay off.',
    limit: 'Turn it on only while the rack is fitted. An empty hitch should not stay in this mode.',
  },
  {
    id: 'arrival',
    title: 'Home Garage and Autoshift',
    cuts: 'Arrival and gear takeovers',
    since: 'v15',
    detail:
      'Home Garage is an arrival option. Autoshift now follows FSD gear predictions, so a stop is less likely to need a manual shift.',
    limit: 'A tight door, a slope, or clutter in the garage is still a manual moment.',
  },
  {
    id: 'grok',
    title: 'Grok route control',
    cuts: 'Cancel-to-reroute interventions',
    since: '15.2',
    detail:
      'Ask Grok to start self-driving, change the speed profile, take a specific exit, stay on a street, add a stop, or set a new destination without canceling the drive.',
    limit: 'Voice control does not replace watching the road. Confirm the route actually changed.',
  },
  {
    id: 'dms',
    title: 'Attention monitoring',
    cuts: 'False attention nags, not driving interventions',
    since: 'v15',
    detail:
      'Cabin-camera monitoring works more often with hats and sunglasses, and is less strict on the higher-speed profiles.',
    limit: 'Fewer nags is not fewer times you should take over. Sunglasses do not make supervision optional.',
  },
];

export const communityStats = [
  {
    id: 'longest',
    label: 'Longest reported streak',
    value: '20,000+ mi',
    detail:
      'Community-reported intervention-free miles under FSD (Supervised). Public 20,000-mile posts predate the wide v15 rollout, so this is not a v15 measurement.',
    source: 'Owner / community reporting',
    sourceUrl: null,
    asOf: '2026-08',
    caveat: 'Not Tesla-certified. “Intervention” definitions differ. Not a typical result.',
  },
  {
    id: 'heavy',
    label: 'Heavy FSD users',
    value: '95%+ auto',
    detail: 'Pattern described by long-streak owners: most daily miles on FSD when conditions allow.',
    source: 'Community anecdotes',
    sourceUrl: null,
    asOf: '2026-08',
    caveat: 'Selection bias. People who post long streaks are not a random sample. Early v15 install counts are too small to replace this.',
  },
  {
    id: 'killers',
    label: 'Common streak breakers',
    value: 'Parking + work zones',
    detail:
      'Lots, garages, and Superchargers still lead owner reports. v15 aims at that with parking history, Tap to Go, and Home Garage. Cones and flaggers do not have a “solved” claim.',
    source: 'Community themes, read against the v15 notes',
    sourceUrl: null,
    asOf: '2026-12',
    caveat: 'Qualitative. Not a fleet telemetry export.',
  },
  {
    id: 'mindset',
    label: 'Community consensus',
    value: 'Safety > streak',
    detail:
      'The streak is a metric. A 25× claim does not change the rule: intervene when you should, including when a new feature is supposed to handle it.',
    source: 'Repeated owner guidance',
    sourceUrl: null,
    asOf: '2026-12',
    caveat: 'A healthy norm. It is not a substitute for judgment behind the wheel.',
  },
];

export const fsdStats = {
  longestStreak: communityStats[0].value,
  avgAutonomous: communityStats[1].value,
  safetyMultiplier: companyStats[2].value,
  realWorldMiles: companyStats[1].value,
  fleetMiles: companyStats[0].value,
  streakNote: companyStats[3].detail,
};

export const commonTips = [
  'On v15, use Tap to Go or your parking history. If the spot is wrong, take over anyway',
  'Let school-zone and speed-camera slowdowns happen. Do not cancel them to save a streak',
  'Bike Rack Mode when a hitch rack is on. The car will pull over and will not reverse',
  'Work zones are still manual. Debris and standing-water detection do not cover cones and flaggers',
  'If Reality View’s plan disagrees with the road, intervene. The picture is not a promise',
  'The 25× line has no published baseline. It is not permission to look away',
  'Use the in-car feedback control so a real intervention becomes training signal',
];

export const examplePosts = [
  {
    user: 'Release notes',
    date: '2026-12-25',
    likes: 'source',
    highlight: 'v15.2',
    text: 'FSD (Supervised) 15.2 adds Tap to Go and Grok route control on top of the v15 network: a new vision encoder, Reality View, learned routing, parking history, hazard detection, and speed-camera slowdown. HW4, early access.',
  },
  {
    user: 'Claim check',
    date: '2026-11',
    likes: 'source',
    highlight: '25× has no baseline',
    text: 'Tesla says the vision encoder improves the critical intervention rate by 25×. It does not publish the old rate, the new rate, or what counts as critical. Crowdsourced v14 trackers sat around 1,000–1,400 miles between critical interventions. Times 25 is a hypothetical, not a v15 measurement.',
  },
  {
    user: 'Owner composite',
    date: '2026-12',
    likes: 'theme',
    highlight: 'Tap to Go',
    text: 'Parking lots are still where streaks die. v15.2 lets you tap a spot in Reality View under 15 mph instead of fighting the car, and a holographic car shows which way it will face. If it picks the wrong stall, take over. The counter can reset.',
  },
  {
    user: 'Owner composite',
    date: '2026-12',
    likes: 'theme',
    highlight: 'Speed cameras',
    text: 'Speed Camera Slowdown is doing the thing people used to brake for. Cancel twice at one camera and it saves that spot. Canceling every camera to keep a smooth streak is the old gamification trap.',
  },
  {
    user: 'Owner composite',
    date: '2026-12',
    likes: 'theme',
    highlight: 'Bike Rack Mode',
    text: 'A hitch rack used to mean no FSD, or constant backup warnings. Bike Rack Mode pulls over near the destination and does not reverse. Autopark and Summon stay off while it is on.',
  },
  {
    user: 'Owner composite',
    date: '2026-12',
    likes: 'theme',
    highlight: 'Work zones',
    text: 'Potholes, chains, and standing water are in the v15 detection list. Cones, flaggers, and a lane that moved overnight are not a solved problem. Manual through the work zone is still the smart takeover.',
  },
  {
    user: 'Fleet counter',
    date: '2026-12-28',
    likes: 'source',
    highlight: '19.5B miles',
    text: 'Tesla’s public FSD counter is around 19.5 billion cumulative miles, about 7.8 billion of them on city streets. That is exposure, not an intervention rate. The quarterly crash chart is still the October update: about 6.0 million miles per major collision.',
  },
  {
    user: 'Owner composite',
    date: '2026-12',
    likes: 'theme',
    highlight: 'Safety first',
    text: 'A short streak with an early takeover beats a long streak you protected by waiting. Reality View shows the plan so you can correct it sooner. It does not make hesitation safer.',
  },
];

export function getRandomTip() {
  return commonTips[Math.floor(Math.random() * commonTips.length)];
}
