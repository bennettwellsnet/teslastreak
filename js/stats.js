/** Quarterly crash rates and the FSD 15 intervention claim.
 *  They are different numbers and stay labeled that way.
 *  Snapshot 2026-12-28. Not affiliated with Tesla. Always supervise FSD (Supervised).
 */

export const snapshotMeta = {
  asOf: '2026-12-28',
  asOfLabel: 'December 28, 2026',
  kind: 'Static snapshot',
  honesty:
    'Crash rates are Tesla’s latest quarterly Vehicle Safety Report. The running mileage counter stays on Tesla’s own page, because a copied total goes stale. The FSD 15 “25×” line is Tesla’s critical-intervention claim and has no published baseline.',
  caveatsTitle: 'How to read these numbers',
  caveats: [
    'Crash rates and intervention rates are not the same. A major collision is an airbag or other non-reversible restraint. A critical intervention is a driver takeover Tesla has not defined in public.',
    'The 25× figure is a ratio with no published starting rate, no definition, and no test conditions. Multiplying a crowdsourced v14 interval by 25 is a hypothetical, not a v15 measurement.',
    'Tesla counts a collision as FSD if the system was on at any point in the five seconds before impact, and does not assign fault. The U.S. average is Tesla’s estimate.',
    'FSD (Supervised) needs an attentive driver who is ready to intervene. A lower intervention rate is not permission to look away.',
  ],
};

/** Tesla / company-published framing. Crash rates stay separate from the v15 intervention claim. */
export const companyStats = [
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
