// AUTO-GENERATED from the live widget HTML (scripts/extract-services.mjs).
// Per-page copy for the 9 Tier-1 service pages, ported verbatim. Rendered by
// src/pages/[service].astro. Titles/H1/meta live in services.ts.

export type Cell = "yes" | "no" | "sometimes";

export interface ServicePageData {
  hero: { emergencyTag: string; subtitle: string; trustSignals: string[]; secondaryCta?: string };
  // timeline/signs/scenarios/categories/differentiators are optional: a page that
  // leads with a direct answer (basement-flooding) drops them to stay scannable.
  timeline?: { title: string; sub: string; ctaLabel: string; cards: { badge: string; title: string; text: string; resolve?: boolean }[] };
  signs?: { title: string; sub: string; note: string; signs: string[] };
  scenarios?: { title: string; sub: string; ctaLabel: string; scenarios: { icon: string; title: string; text: string; linkLabel: string; href: string }[] };
  process: { title: string; sub: string; ctaLabel: string; steps: { title: string; text: string }[] };
  categories?: { title: string; sub: string; note: string; categories: { key: string; number: string; risk: string; name: string; desc: string; sources: string[] }[] };
  differentiators?: { title: string; sub: string; rows: { feature: string; others: Cell; cpr: Cell }[] };
  insurance: { title: string; desc: string; points: string[] };
  faqTitle: string; faqSub: string; faqCtaLabel: string;
  faq: { q: string; a: string }[];
  related: { title: string; sub: string; cards: { title: string; text: string; href: string }[] };
  reviewsTitle: string; reviewsSub: string;
  finalCta: string; contactHeading: string; contactDesc: string;
  areaTitle: string; areaSub: string; areaInfoHeading: string; areaInfoBlurb: string;
  cost?: { title: string; sub: string; note: string; rows: { name: string; range: string }[] };
  /** H3-level prose under the cost table — what moves the number on this page.
   *  Same slot the mold town pages use (moldLocations.costDetail). */
  costDetail?: { tag: string; html: string }[];
  /** Actionable prose rendered high on the page, above the timeline — the
   *  "what do I do right now / who do I call" answer. */
  guide?: { tag: string; html: string }[];
  /** Page-scoped overrides for copy that otherwise falls back to the shared
   *  widget defaults (WarningSigns / FinalCta / ContactForm). Used where a page
   *  must not carry the default wording. */
  signsCtaLabel?: string;
  finalCtaSecondaryLabel?: string;
  contactCardTitle?: string;
  contactCardSub?: string;
  contactTrustItems?: string[];
  /** Town-page link block (mold-removal only). Renders as a RelatedServices grid
   *  above the service-area map — the parent→child signal for the five
   *  /mold-removal-{town} pages, which are NOT nested under this URL. */
  townLinks?: { title: string; text: string; href: string }[];
  /** Local-cause prose rendered after the cost section (basement-flooding). */
  causes?: { tag: string; html: string }[];
  /** ProofStrip items override (the widget default describes a Charlotte-metro footprint). */
  proof?: { icon: string; label: string; detail: string }[];
  /** ServiceArea city links override (defaults to the footer list). */
  areaCities?: { label: string; href: string }[];
  /** Drop the reviews band (the page's structure is set by its search intent). */
  hideReviews?: boolean;
  /** Service JSON-LD override: a more specific serviceType and a narrower areaServed. */
  serviceSchema?: { serviceType: string; areaServed: string[] };
}

export const servicePages: Record<string, ServicePageData> = {
  "water-damage-restoration": {
    hero: { emergencyTag: '24/7 Emergency Water Damage Response', subtitle: 'Burst pipe, flooded basement, or storm damage? We pull out the water, dry the structure, and rebuild what we tear out, with one certified crew from start to finish. We bill your insurance directly, so you pay your deductible and nothing beyond it.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Direct Insurance Billing'], secondaryCta: 'Request an Assessment' },
    timeline: { title: 'What Happens to Your Home After Water Damage', sub: 'Water damage is a chain reaction. Here\'s what happens inside your walls and floors if it isn\'t stopped fast.', ctaLabel: 'The faster we start, the more we can save. Call anytime. We\'re here 24/7.', cards: [
      { badge: '0 – 60 Minutes', title: 'Water Soaks In', text: 'Water wicks into drywall about an inch an hour. Carpet pad soaks up many times its weight. Particleboard swells and falls apart on contact.' },
      { badge: '1 – 24 Hours', title: 'Materials Start to Fail', text: 'Drywall gets soft and sags. Wood floors cup and buckle as water comes up from below. Laminate splits at the seams, and metal parts start to rust.' },
      { badge: '24 – 48 Hours', title: 'Mold Starts to Grow', text: 'Mold takes hold on anything damp. It grows behind walls and under floors where the air is still. Cleanup costs jump at this point.' },
      { badge: 'Our Response', title: 'We Stop the Damage', text: 'Our pumps pull out the standing water. Big dehumidifiers and fans dry every wet spot we find with thermal cameras. An antimicrobial spray stops mold before it can spread.', resolve: true }
    ] },
    signs: { title: 'Signs of Water Damage', sub: 'Caught early, water damage is a quick fix. Left alone, it turns into mold and rot. If you spot any of these, call us.', note: 'Not sure how bad it is? We inspect with thermal imaging, so we\'ll find every wet spot.', signs: ['Water stains on ceilings or walls', 'Peeling or bubbling paint', 'Warped or buckling floors', 'Musty or damp smell', 'Soft or sagging drywall', 'Mold or mildew spots', 'A water bill that jumped', 'Dark or discolored patches', 'Active drips or leaks', 'Standing water anywhere', 'A sagging spot in the ceiling', 'Heavy condensation or humidity'] },
    scenarios: { title: 'What Happened? We Handle It All.', sub: 'It doesn\'t matter how the water got in. We pull it out, dry the structure, and rebuild what we tear out. Here\'s what we see every week.', ctaLabel: 'Water in your home right now? Don\'t wait. The damage doubles every day.', scenarios: [
      { icon: 'droplet', title: 'Burst Pipes & Supply Line Breaks', text: 'A burst pipe can dump hundreds of gallons in minutes. We pull out the water, strip the wet materials, and dry the structure before mold starts. Most policies cover this, and we handle the claim for you.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Water Heater, Washer & Dishwasher Leaks', text: 'Appliance leaks flood kitchens, laundry rooms, and basements with no warning. Water soaks into cabinets, subfloors, and walls fast. We pull out what\'s wet, dry the cavity, and rebuild it: cabinets, flooring, drywall, all of it.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'storm', title: 'Storm & Flood Damage', text: 'Heavy rain and storms push water in through doors, windows, and the foundation. We pump it out, set up full drying gear, and protect your belongings while the structure dries.', linkLabel: 'Learn more', href: '/storm-damage' },
      { icon: 'hazard', title: 'Sewage Backups', text: 'Sewage is a biohazard. It carries bacteria and viruses. We remove the waste in full protective gear, sanitize every surface, spray antimicrobial, and replace anything that can\'t be saved.', linkLabel: 'Learn more', href: '/sewage-cleanup' },
      { icon: 'droplet', title: 'Roof Leaks & Ceiling Damage', text: 'A slow roof leak can soak insulation and drywall for weeks before you see the stain. We find the full extent with thermal cameras, dry it out, and replace damaged ceilings, insulation, and paint.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'storm', title: 'Basement & Crawl Space Flooding', text: 'Standing water under your home attacks the foundation, the floor joists, and anything stored down there. We pump it out, run dehumidifiers in tight spaces, and repair the damage before it spreads.', linkLabel: 'Learn more', href: '/basement-flooding' }
    ] },
    process: { title: 'How Professional Water Damage Restoration Works', sub: 'Every job follows the same steps. Here\'s what our IICRC-certified crew does at each stage, and why it matters for your home and your insurance claim.', ctaLabel: 'Every step is documented. Every reading is logged. Your claim stays on track from day one.', steps: [
      { title: 'Stop the Source First', text: 'Before we pull out a single gallon, we stop the water. If it\'s a burst pipe, we shut the supply. If it\'s a roof leak, we tarp it. Stopping the source keeps the area from re-flooding while we dry it.' },
      { title: 'Find Every Wet Spot', text: 'We scan the walls, floors, and ceilings with FLIR thermal imaging cameras and moisture meters to map exactly where the water went. They spot moisture behind walls without cutting a single hole. That map guides where we place the gear, and it gives your adjuster the proof they need to approve the claim.' },
      { title: 'Pull Out the Water and Dry It', text: 'We use truck-mounted extractors that move over 200 gallons an hour, then set commercial dehumidifiers and fans based on the moisture map. Every wet room gets the right airflow and drying. No guesswork.' },
      { title: 'Daily Checks and Insurance Photos', text: 'We come back every day to log the moisture readings. Those daily logs, plus time-stamped photos, give your insurance company the proof they need to process the claim without delays or denials.' },
      { title: 'Tear Out, Rebuild, and Verify', text: 'Once the structure hits target dryness, we remove what\'s damaged and rebuild it. Drywall, paint, trim, cabinets, flooring, subfloors: our own crew does all of it. We take final readings to confirm it\'s dry before we close the job.' }
    ] },
    categories: { title: 'Not All Water Is the Same', sub: 'The kind of water that got in decides how we treat it, what we can save, and how risky it is to your family. Here are the three categories.', note: 'Why this matters: The water category decides your insurance coverage, what we can save, and the safety steps we follow. We test and label the water when we arrive, so you know what you\'re dealing with, and your claim is documented right from day one.', categories: [
      { key: 'clean', number: 'Category 1', risk: 'Lowest Risk', name: 'Clean Water', desc: 'Clean water comes from a safe source and isn\'t a health risk at first. But if it sits more than 48 hours without proper drying, bacteria grow and it turns into grey water. Fast cleanup still matters.', sources: ['Burst pipes', 'Supply line breaks', 'Overflowing tubs or sinks', 'Rainwater', 'Melting ice or snow'] },
      { key: 'grey', number: 'Category 2', risk: 'Health Hazard', name: 'Grey Water', desc: 'Grey water is dirty and can make you sick if you touch it or swallow it. Carpet pad and other soft materials that soak it up have to be removed right away. Left for 48 hours, it becomes black water.', sources: ['Washing machine overflow', 'Dishwasher leaks', 'Toilet overflow (urine only)', 'Sump pump failure', 'Broken aquariums'] },
      { key: 'black', number: 'Category 3', risk: 'Severe Health Threat', name: 'Black Water', desc: 'Black water holds sewage, bacteria, and harmful chemicals. It needs full protective gear, safe disposal, antimicrobial treatment, and removal of everything soft it touched. Don\'t try to clean it yourself.', sources: ['Sewage backups', 'Toilet backflow (fecal)', 'Rising floodwater', 'River or creek overflow', 'Standing water over 48 hrs'] }
    ] },
    differentiators: { title: 'What Sets a Full-Service Restoration Company Apart', sub: 'Most companies only do the emergency part: they rip out the wet materials and leave. Then you hire a second contractor for drywall, a third for paint, a fourth for flooring. Carolina Pro Restoration does the whole job with one crew and one project manager.', rows: [
      { feature: 'Emergency water extraction', others: 'yes', cpr: 'yes' },
      { feature: 'Structural drying with daily monitoring', others: 'sometimes', cpr: 'yes' },
      { feature: 'Drywall, paint, trim & flooring rebuild', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'FLIR thermal imaging on every job', others: 'no', cpr: 'yes' },
      { feature: 'Direct insurance billing (Xactimate)', others: 'sometimes', cpr: 'yes' },
      { feature: 'One dedicated project manager', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Your Insurance Claim, Handled From Day One', desc: 'Adjusters use Xactimate to price every job. When your contractor writes the estimate in a different format, it creates back-and-forth that can delay your claim by weeks. We write every line in Xactimate from the start, so your adjuster can approve it without translating anything.', points: ['Damage photos taken when we arrive and every day after', 'Moisture readings logged daily at every point', 'Xactimate estimate written to match your adjuster', 'We talk to your adjuster directly, so you stay out of the middle', 'We bill your insurance directly, so you pay your deductible, not the balance'] },
    faqTitle: 'Understanding Water Damage Restoration', faqSub: 'Plain answers to the questions homeowners ask most about cleanup, drying, rebuild, and insurance.', faqCtaLabel: 'Have a question we did not cover? Call us. We are available 24/7.',
    faq: [
      { q: 'What is the difference between Category 1, 2, and 3 water?', a: 'Category 1 is clean water from a safe source, like a burst supply line. Category 2 (grey water) is dirty, such as a washing machine overflow or a failed sump pump. Category 3 (black water) is sewage, floodwater, or any water that has sat more than 48 hours. The category decides what we can save, the safety steps we follow, and how your claim is documented.' },
      { q: 'Can hardwood floors be saved after water damage?', a: 'Sometimes. It depends on how long the water sat and whether the boards have cupped or buckled. If we start drying in the first 24 hours and the subfloor is still sound, we can often dry the wood in place with mats and dehumidifiers. Once it is back to a normal moisture level, we re-check it. If the warping is permanent, we replace only the damaged boards so the repair blends in.' },
      { q: 'What equipment do you use to dry it out?', a: 'Truck-mounted extractors for fast water removal, weighted tools for carpet and pad, low-grain dehumidifiers, high-speed air movers, thermal cameras to find hidden water, and moisture meters to track drying each day. It is all commercial-grade gear, not rental-store units.' },
      { q: 'How do you stop mold after water damage?', a: 'Speed. We start pulling out water within an hour of your call. Once the standing water is gone, we spray an EPA-registered antimicrobial on the framing and subfloor, then run dehumidifiers to keep humidity under 50 percent. We log readings daily, and if anything cannot be dried in time, we remove it. Not sure if you already have a hidden problem? See our guide to the <a href="/7-signs-hidden-water-damage-fort-mill-rock-hill-sc">7 signs of hidden water damage</a> Fort Mill and Rock Hill homeowners most often miss.' },
      { q: 'What does Xactimate have to do with my claim?', a: 'Xactimate is the pricing software almost every adjuster uses. When we write the estimate in that same software, the line items match and the claim moves faster. We build it on site with current local pricing, attach the daily logs and photos, and send it straight to your adjuster, which cuts out the back-and-forth that stalls most claims.' },
      { q: 'Should I file a claim or pay out of pocket?', a: 'If the damage is sudden and accidental, like a burst pipe, an appliance failure, or a storm, your homeowners policy almost always covers it. Filing makes sense once the repairs pass your deductible, which they usually do once drywall and flooring are involved. We give you an on-site assessment with a written scope so you can see the cost before you decide. If you file, we handle every step of the claim.' },
      { q: 'How do I know when my house is really dry?', a: 'We measure the moisture every day at several points: framing, subfloor, drywall, and concrete. It is done when every reading is back to the normal level for that material, usually within a point or two of the dry areas in your home. You get a final drying report with every reading before we start the rebuild.' },
      { q: 'What is the difference between mitigation and restoration?', a: 'Mitigation is the emergency part: pulling out the water, removing what cannot be saved, drying the structure, and treating for mold. Restoration is the rebuild: new drywall, paint, <a href="/flooring-repair">flooring</a>, cabinets, and trim. It also covers exterior structures like <a href="/decks-and-porches">decks and porches</a> when the water or storm reached them. Most companies only do mitigation and hand you off to a general contractor for the rebuild. We do both with one crew and one project manager, which keeps the job on schedule.' },
      { q: 'Do you provide water damage restoration in Pineville, NC?', a: 'Yes. Pineville is about 15 minutes from our Fort Mill shop, and we respond there 24/7. Our <a href="/water-damage-restoration-pineville-nc">water damage restoration in Pineville</a> covers burst pipes, appliance leaks, crawlspace flooding, and storm damage: extraction, structural drying, and the full rebuild, all with one crew. Call <a href="tel:9802773700">(980) 277-3700</a> any time.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Burst Pipe Repair', text: 'A burst or frozen pipe is one of the most common causes of water damage.', href: '/burst-pipe-repair' },
      { title: 'Sewage Cleanup', text: 'When the water is contaminated, we handle the safe, sanitized cleanup.', href: '/sewage-cleanup' },
      { title: 'Basement Flooding', text: 'Water heads for the lowest level of your home. We pump it out and dry it.', href: '/basement-flooding' },
      { title: 'Mold Removal', text: 'Water left too long grows mold. We remove it and stop it returning.', href: '/mold-removal' },
      { title: 'Water Mitigation', text: 'The emergency first phase: fast extraction, drying, and mold treatment before the loss grows.', href: '/water-mitigation' }
    ] },
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From emergency water removal to full rebuilds, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Need Water Damage Help? Talk to Our Team Now.', contactHeading: 'Get Water Damage Help Now', contactDesc: 'Water won\'t wait, and neither do we. Call or text for a fast response, or send us the details and we\'ll get right back to you.',
    areaTitle: 'We Respond Across the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with crews across York County and the south Charlotte area. Pick your city below for local details.', areaInfoHeading: 'Fast Response Across the Region', areaInfoBlurb: 'Our trucks reach most of York County and south Charlotte in under an hour.',
    signsCtaLabel: 'Request an Inspection',
    finalCtaSecondaryLabel: 'Request an Assessment',
    contactCardTitle: 'Request an Assessment',
    contactCardSub: 'No pressure. We\'ll get right back to you.',
    contactTrustItems: [
      'We answer 24/7 and respond fast',
      'On-site assessment with a written scope',
      'We bill your insurance directly',
      'IICRC certified, SC licensed & insured',
      'One crew from cleanup to rebuild',
    ],
  },
  "water-mitigation": {
  hero: {
    emergencyTag: '🚨 24/7 Emergency Water Mitigation Response',
    subtitle: 'Water mitigation is the emergency first phase, pulling out the water, removing what cannot be saved, drying the structure, and treating for mold. Every hour you wait, the damage spreads and the repair bill grows. We are based in Fort Mill and aim to reach you in 60 minutes or less, often 25 to 35 minutes locally.',
    trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Direct Insurance Billing'],
    secondaryCta: 'Request an Assessment',
  },
  timeline: {
    title: 'What Delay Does to a Water Loss',
    sub: 'Water does not sit still. It wicks into drywall, soaks subfloor, and feeds mold. Here is how a small leak turns into a big one.',
    ctaLabel: 'The faster mitigation starts, the more of your home we can save. Call anytime. We\'re here 24/7.',
    cards: [
      {
        badge: 'First Hour',
        title: 'Water Spreads',
        text: 'Water travels along floors and wicks up drywall and baseboards. What looks like a puddle is already under the flooring and inside the walls.',
      },
      {
        badge: '24 to 48 Hours',
        title: 'Mold Begins',
        text: 'Mold can start growing within 24 to 48 hours on damp surfaces. Drywall swells, flooring lifts, and odors set in. Category 1 clean water starts turning Category 2.',
      },
      {
        badge: 'Days Later',
        title: 'Structural Damage',
        text: 'Subfloor and framing stay wet. Trim warps, cabinets delaminate, and mold moves into the wall cavity. More materials now have to be torn out instead of dried.',
      },
      {
        title: 'We Stop the Spread',
        text: 'We stop the source, map the moisture with FLIR, and extract fast with truck-mounted units that move 200+ gallons an hour. Early mitigation saves materials and keeps the loss small.',
        badge: 'Our Response',
        resolve: true,
      },
    ],
  },
  signs: {
    title: 'Signs You Need Mitigation Now',
    sub: 'If you see any of these, the clock is already running. Call before you start pulling things apart.',
    note: 'When in doubt, call. A 2 minute call can tell you whether you have an emergency on your hands.',
    signs: [
      'Standing water on the floor',
      'Water spreading across the room',
      'Wet, soft, or bulging drywall',
      'Ceiling stains or sagging',
      'Buckled or lifting flooring',
      'A musty or damp smell',
      'Water dripping from a light fixture',
      'A pipe or supply line leaking',
      'Water heater pooling at the base',
      'Washer or dishwasher overflow',
      'Wet carpet or soaked padding',
      'Water in the crawlspace or basement',
    ],
  },
  scenarios: {
    title: 'Common Water Emergencies We Mitigate',
    sub: 'Different sources call for different steps. Here is what we handle most in Fort Mill and the surrounding area.',
    ctaLabel: 'Get help now',
    scenarios: [
      {
        icon: 'droplet',
        title: 'Burst Pipe',
        text: 'A split or frozen line can release gallons per minute. In older Baxter Village homes, Dura-PEX plumbing is prone to pinhole leaks that soak walls before anyone notices.',
        linkLabel: 'Get help now',
        href: '/contact-us',
      },
      {
        icon: 'droplet',
        title: 'Appliance Leak',
        text: 'Dishwashers, washing machines, and ice makers fail behind cabinets and walls. The water hides until the flooring buckles or the ceiling below shows a stain.',
        linkLabel: 'Get help now',
        href: '/contact-us',
      },
      {
        icon: 'droplet',
        title: 'Water Heater Failure',
        text: 'A ruptured tank dumps 40 or more gallons at once, usually into a closet, garage, or crawlspace. We extract fast and dry the structure before it wicks further.',
        linkLabel: 'Get help now',
        href: '/contact-us',
      },
      {
        icon: 'storm',
        title: 'Storm or Flood Intrusion',
        text: 'York County gets about 44 inches of rain a year, and clay-heavy soil drains poorly. Hurricane Helene flooded crawlspaces across the area in 2024.',
        linkLabel: 'Get help now',
        href: '/contact-us',
      },
      {
        icon: 'hazard',
        title: 'Sewage Backup',
        text: 'A sewer or drain backup is Category 3 black water. It needs careful removal and disinfection, not just extraction, to keep your family safe.',
        linkLabel: 'Learn more',
        href: '/sewage-cleanup',
      },
      {
        icon: 'home',
        title: 'Roof Leak',
        text: 'Rain finds its way through flashing and old shingles into the attic and down the walls. We trace the moisture with thermal imaging and dry it before mold takes hold.',
        linkLabel: 'Get help now',
        href: '/contact-us',
      },
    ],
  },
  process: {
    title: 'Our Water Mitigation Process',
    sub: 'Mitigation is the emergency part. Here is exactly what our crew does, step by step, from the moment we arrive.',
    ctaLabel: 'Start your mitigation',
    steps: [
      {
        title: 'Stop the Source',
        text: 'We find and stop the water first. Shutting off the supply or fixing the failure point is the only way to keep drying from being a losing battle.',
      },
      {
        title: 'Map the Moisture',
        text: 'We use FLIR thermal imaging and moisture meters to find water you cannot see, inside walls, under flooring, and in the subfloor. You cannot dry what you have not found.',
      },
      {
        title: 'Extract the Water',
        text: 'Truck-mounted extractors move 200+ gallons an hour. We pull out standing water and remove materials that cannot be saved, like soaked padding and swollen drywall.',
      },
      {
        title: 'Dry and Monitor',
        text: 'Commercial low-grain dehumidifiers and air movers dry the structure. We take daily moisture readings and log them so progress is documented, not guessed.',
      },
      {
        title: 'Treat and Verify Dry',
        text: 'We apply EPA-registered antimicrobial to treat for mold, then confirm every surface reads dry against readings for unaffected materials. Mitigation is complete when the structure is verified dry.',
      },
    ],
  },
  categories: {
    title: 'Water Categories Guide Every Step',
    sub: 'The category of water decides what can be saved and what safety steps we take. We assess this before anything else.',
    note: 'Clean water can turn grey or black the longer it sits. That is one more reason fast mitigation matters.',
    categories: [
      { key: 'clean', number: 'Category 1', risk: 'Lowest Risk', name: 'Clean Water', desc: 'Water from a clean source like a supply line or water heater. If we reach it fast, most materials can be dried in place and saved.', sources: ['Burst pipes', 'Supply line breaks', 'Overflowing tubs or sinks', 'Rainwater', 'Melting ice or snow'] },
      { key: 'grey', number: 'Category 2', risk: 'Health Hazard', name: 'Grey Water', desc: 'Water with some contamination, such as a dishwasher or washing machine overflow. Some porous materials have to be removed, and surfaces are disinfected.', sources: ['Washing machine overflow', 'Dishwasher leaks', 'Toilet overflow (urine only)', 'Sump pump failure', 'Broken aquariums'] },
      { key: 'black', number: 'Category 3', risk: 'Severe Health Threat', name: 'Black Water', desc: 'Grossly contaminated water from sewage or flooding. Affected porous materials come out, and everything is disinfected to protect your health.', sources: ['Sewage backups', 'Toilet backflow (fecal)', 'Rising floodwater', 'River or creek overflow', 'Standing water over 48 hrs'] }
    ],
  },
  differentiators: {
    title: 'Why Homeowners Call Us First',
    sub: 'Not every company does mitigation the same way. Here is how we compare.',
    rows: [
      { feature: 'Answers the phone 24/7', others: 'sometimes', cpr: 'yes' },
      { feature: '60 minutes or less response goal', others: 'sometimes', cpr: 'yes' },
      { feature: 'IICRC certified technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'FLIR thermal imaging to find hidden water', others: 'sometimes', cpr: 'yes' },
      { feature: 'Daily logged moisture readings', others: 'no', cpr: 'yes' },
      { feature: 'Verifies the structure is dry before finishing', others: 'sometimes', cpr: 'yes' },
      { feature: 'Same crew continues into the rebuild', others: 'no', cpr: 'yes' },
      { feature: 'Direct insurance billing in Xactimate', others: 'sometimes', cpr: 'yes' },
      { feature: 'English and Spanish spoken', others: 'sometimes', cpr: 'yes' },
    ],
  },
  insurance: {
    title: 'We Work Directly With Your Insurance',
    desc: 'Mitigation is almost always the covered part of a water loss, and acting fast is what your policy expects. We handle the paperwork so you can focus on your home.',
    points: [
      'Estimates written in Xactimate, the standard insurers use',
      'Daily photo and moisture-reading documentation of the loss',
      'Direct insurance billing on covered work',
      'You pay your deductible and nothing beyond it on covered work',
      'We speak with your adjuster so you do not have to translate',
    ],
  },
  faqTitle: 'Water Mitigation Questions',
  faqSub: 'Straight answers to what homeowners ask us most during an emergency.',
  faqCtaLabel: 'Talk to a technician',
  faq: [
    {
      q: 'What is water mitigation?',
      a: 'Water mitigation is the emergency part: pulling out the water, removing what cannot be saved, drying the structure, and treating for mold. It is what stops a small loss from becoming a big one. The goal is to protect your home before any rebuilding begins.',
    },
    {
      q: 'What is the difference between mitigation and restoration?',
      a: 'Mitigation is the emergency work of extracting, drying, and treating. Restoration is the rebuild, putting back drywall, flooring, and finishes. Our same crew carries your project from mitigation straight through <a href="/water-damage-restoration">water damage restoration</a>, so nothing gets handed off or lost.',
    },
    {
      q: 'How fast does mitigation need to start?',
      a: 'As fast as possible. Mold can start growing within 24 to 48 hours, and water keeps wicking into walls and subfloor the whole time. We are based in Fort Mill and typically reach local homes in 25 to 35 minutes, with a goal of 60 minutes or less across our service area. Call <a href="tel:9802773700">(980) 277-3700</a> any time.',
    },
    {
      q: 'Is water mitigation covered by insurance?',
      a: 'Mitigation is usually the covered part of a sudden water loss, and most policies expect you to act quickly to limit the damage. We write estimates in Xactimate and bill your insurer directly. On covered work, you pay your deductible and nothing beyond it.',
    },
    {
      q: 'What happens if I wait?',
      a: 'The loss grows. Water spreads under flooring and into walls, clean water turns grey or black, and mold can take hold within 24 to 48 hours. Materials that could have been dried in place end up being torn out and rebuilt. Waiting almost always makes the job larger.',
    },
    {
      q: 'Does Carolina Pro Restoration also do the rebuild?',
      a: 'Yes. The same crew that handles your mitigation continues into the rebuild, so there is no second company and no gap. See our full <a href="/water-damage-restoration">water damage restoration</a> page for how the repair phase works.',
    },
    {
      q: 'How do you know the structure is dry?',
      a: 'We take daily moisture readings and log them, then compare affected materials against readings for unaffected areas of your home. Mitigation is only complete when every surface reads dry, not when it looks dry. That documentation also supports your insurance claim.',
    },
  ],
  related: {
    title: 'Related Services',
    sub: 'Mitigation often connects to other work. Here is where to go next.',
    cards: [
      { title: 'Water Damage Restoration', text: 'The full job end to end, from emergency drying through the complete rebuild.', href: '/water-damage-restoration' },
      { title: 'Mold Removal', text: 'When water sat too long, we find and remove the mold and treat the source.', href: '/mold-removal' },
      { title: 'Basement Flooding', text: 'Crawlspace and basement water is common here, especially after heavy rain.', href: '/basement-flooding' },
      { title: 'Sewage Cleanup', text: 'Category 3 black water needs safe removal and full disinfection, not just extraction.', href: '/sewage-cleanup' },
    ],
  },
  reviewsTitle: 'What Your Neighbors Say',
  reviewsSub: 'Rated 4.9 stars across 40+ Google reviews from homeowners across Fort Mill and the Carolinas.',
  finalCta: 'Water spreads by the minute. Call now and we will get a crew moving.',
  contactHeading: 'Get Mitigation Started Now',
  contactDesc: 'Tell us what happened and where. We will dispatch an IICRC certified crew and walk you through the first steps while we are on the way.',
  areaTitle: 'Where We Respond',
  areaSub: 'Based in Fort Mill, serving York County and south Charlotte.',
  areaInfoHeading: 'Fort Mill Based, Carolinas Covered',
  areaInfoBlurb: 'Our office sits at 3650 Centre Cir Ste I in Fort Mill, so York County is our backyard. We respond fast across Tega Cay, Rock Hill, Indian Land, Lake Wylie, Clover, York, and Lancaster, plus Charlotte, Ballantyne, Pineville, Matthews, Mint Hill, and Waxhaw. IICRC certified, SC licensed, and insured for work in both Carolinas.',
  signsCtaLabel: 'Call (980) 277-3700',
  finalCtaSecondaryLabel: 'Request an Assessment',
  contactCardTitle: 'Water Mitigation, 24/7',
  contactCardSub: 'Answered day or night by a real person.',
  contactTrustItems: ['Answered 24/7', '60 minutes or less response goal', 'IICRC Certified Technicians', 'SC Licensed & Fully Insured', 'Direct Insurance Billing'],
},
  "storm-damage": {
    hero: { emergencyTag: '24/7 Emergency Storm Damage Response', subtitle: 'Fallen trees, roof and wind damage, hail, or flooding and water in your home? We tarp and board up fast, then handle the full rebuild with one crew from emergency response to finish. We work directly with your insurance, so the claim is one less thing to worry about.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Insurance Claims Approved'], secondaryCta: 'Request a Free Assessment' },
    timeline: { title: 'What Happens After a Storm Hits', sub: 'Storm damage doesn\'t stop when the rain does. Here\'s how a few hours can turn one broken spot into a much bigger problem.', ctaLabel: 'The faster we start, the more we can save. Call anytime. We\'re here 24/7.', cards: [
      { badge: 'The Storm Hits', title: 'Wind and Debris Break In', text: 'High winds tear off shingles and snap branches. A broken window, a hole in the roof, or fallen limbs let rain, wind, and debris straight into your home.' },
      { badge: 'First Few Hours', title: 'Water Soaks In Deep', text: 'Rain pours through the opening and spreads fast. Drywall, insulation, and wood framing soak it up. Ceilings sag and floors stay wet long after the storm passes.' },
      { badge: '24 – 48 Hours', title: 'Mold and Rot Begin', text: 'Mold starts to grow on anything damp. Wet wood begins to rot and weaken. The longer the water sits, the more of your home it ruins.' },
      { badge: 'Our Response', title: 'We Secure and Restore', text: 'We board up broken windows and tarp the roof to keep more water out. Then we dry every wet spot, treat for mold, and rebuild your home back to normal.', resolve: true }
    ] },
    signs: { title: 'Signs of Storm Damage', sub: 'After a big storm, damage is not always easy to see. Catch it early and the fix is simple. Wait too long and water gets in, leading to rot and mold. If you spot any of these, call us.', note: 'Not sure how bad it is? The inspection is free. We\'ll check the roof, walls, and everything in between.', signs: ['Missing or lifted shingles', 'Water stains or fresh leaks on ceilings', 'Damp spots or leaks on walls', 'Dented siding from hail', 'Bent gutters or vents', 'Fallen limbs or trees on the house', 'Broken or cracked windows', 'Soaked or wet insulation', 'A musty or damp smell', 'Holes from flying debris', 'A sagging spot in the ceiling', 'Loose or scattered roof debris'] },
    scenarios: { title: 'Storm Damage? We Handle All of It.', sub: 'It doesn\'t matter what the storm threw at your home. We board up, dry it out, and rebuild what got torn apart. Here\'s what we see after every big storm.', ctaLabel: 'Storm just hit your home? Don\'t wait. Open damage lets in more water every hour.', scenarios: [
      { icon: 'tree', title: 'Fallen Trees & Limbs', text: 'High winds can drop a tree or heavy limb right through your roof or wall. We make the home safe, clear the debris, tarp the opening, and rebuild the damaged area. Most policies cover this, and we handle the claim for you.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Roof & Wind Damage', text: 'Strong winds rip off shingles and tear open the roof deck. Once that happens, rain pours straight into your attic and ceilings. We tarp the roof fast, dry the structure, and rebuild what the storm took.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Hail Damage', text: 'Hail dents roofs, cracks shingles, and breaks skylights and siding. The damage often hides until leaks start weeks later. We inspect the full roof, document it for your claim, and repair every weak spot.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'storm', title: 'Flooding & Water Intrusion', text: 'Storms push water in through broken windows, roof holes, and the foundation. We pump it out, set up full drying gear, and protect your belongings while the structure dries.', linkLabel: 'See our water damage restoration', href: '/water-damage-restoration' },
      { icon: 'storm', title: 'Broken Windows & Storm Debris', text: 'Flying debris shatters windows and lets wind and rain pour inside. We board up the openings right away to keep your home secure, clear the broken glass and debris, and clean up the mess.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'home', title: 'Structural & Impact Damage', text: 'A hard storm can crack walls, bend framing, and weaken the parts that hold your home up. We check the structure, brace what is unsafe, and rebuild it back to strong and solid.', linkLabel: 'Get help now', href: '/contact-us' }
    ] },
    process: { title: 'How Storm Damage Restoration Works', sub: 'Every storm job follows the same steps. Here\'s what our IICRC-certified crew does at each stage, and why it matters for your home and your insurance claim.', ctaLabel: 'Every step is documented. Every reading is logged. Your claim stays on track from day one.', steps: [
      { title: 'Emergency Board-Up & Roof Tarping', text: 'We secure the home first. We board up broken windows and tarp the roof to keep rain, wind, and intruders out. Stopping more water from getting in protects what\'s still dry while we get to work.' },
      { title: 'Damage Assessment & Insurance Photos', text: 'We walk the whole property and map every bit of damage: roof, walls, floors, and yard. We take time-stamped photos and write up the full scope. That gives your adjuster the proof they need to approve the claim fast.' },
      { title: 'Water Extraction & Structural Drying', text: 'Storms push water deep into floors and walls. We pull it out with truck-mounted extractors, then set commercial dehumidifiers and fans to dry the structure all the way. We log moisture readings so we know it\'s dry.' },
      { title: 'Tree, Limb & Debris Removal', text: 'High winds bring down trees, limbs, and debris. We clear it all safely off the roof, out of the yard, and away from your home, so the rebuild can start clean. We haul it away when we\'re done.' },
      { title: 'Repairs, Rebuild & Final Check', text: 'One crew handles it start to finish. We fix the roof, drywall, paint, trim, and flooring, whatever the storm damaged. We take final readings and walk the job with you to confirm everything is dry and done right.' }
    ] },
    categories: { title: 'Types of Storm Damage We Restore', sub: 'A storm can hit your home in more than one way. The kind of damage decides how we secure your home, what we can save, and how fast we need to act. Here are the three main types.', note: 'Why this matters: The type of storm damage decides your insurance coverage, what we can save, and the steps we follow to make your home safe. We are IICRC certified, South Carolina licensed and fully insured, and available 24/7. We document everything when we arrive, so your claim is on record right from day one. Call (980) 277-3700 or request help now .', categories: [
      { key: 'clean', number: 'Wind', risk: 'Common', name: 'Wind Damage', desc: 'High winds rip off shingles, tear loose siding, and snap tree limbs onto your home. Once the roof is open, rain gets in fast. We tarp the roof, board up openings, and stop more water from coming in.', sources: ['Missing shingles', 'Torn or loose siding', 'Fallen tree limbs', 'Bent gutters', 'Lifted roof edges'] },
      { key: 'grey', number: 'Hail', risk: 'Often Hidden', name: 'Hail Damage', desc: 'Hail dents and cracks shingles, gutters, and vents. The harm is often hard to spot from the ground, but it can let water seep in over time. We inspect every surface and document each dent for your claim.', sources: ['Bruised shingles', 'Dented gutters', 'Cracked vents', 'Dinged flashing', 'Hidden roof leaks'] },
      { key: 'black', number: 'Water', risk: 'Most Urgent', name: 'Water & Flood Damage', desc: 'When storm water gets inside, it soaks floors, walls, and belongings. Mold can start in 24 to 48 hours. We pump out the water, dry the structure, and treat the area. Learn more about our water damage restoration service.', sources: ['Roof leak intrusion', 'Flooded basements', 'Soaked drywall', 'Rising floodwater', 'Standing water'] }
    ] },
    differentiators: { title: 'What Sets a Full-Service Storm Restoration Company Apart', sub: 'After a storm, most companies only do the emergency part. They tarp the roof and leave. Then you hire a second contractor for water cleanup, a third for drywall, a fourth for the rebuild. Carolina Pro Restoration handles the whole job, from board-up to finished rebuild, with one crew and one project manager.', rows: [
      { feature: '24/7 emergency board-up and roof tarping', others: 'sometimes', cpr: 'yes' },
      { feature: 'IICRC certified structural drying', others: 'sometimes', cpr: 'yes' },
      { feature: 'One crew from cleanup to full rebuild', others: 'no', cpr: 'yes' },
      { feature: 'Storm damage photos and full documentation', others: 'sometimes', cpr: 'yes' },
      { feature: 'Xactimate estimates for insurance', others: 'no', cpr: 'yes' },
      { feature: 'Direct billing to your insurance company', others: 'sometimes', cpr: 'yes' },
      { feature: 'One dedicated project manager', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Your Storm Insurance Claim, Handled From Day One', desc: 'Storm claims move faster when the paperwork is right the first time. Adjusters price every job in Xactimate, so when a contractor writes the estimate another way, it creates back-and-forth that can stall your claim for weeks. We document the damage, write the estimate in Xactimate, and deal with your adjuster from the start, so the repairs can begin sooner.', points: ['Storm damage photos taken the moment we arrive on site', 'Roof, water, and structural damage fully documented', 'Xactimate estimate written to match your adjuster', 'We talk to your adjuster directly, so you stay out of the middle', 'We bill your insurance directly, so you pay your deductible, not the balance'] },
    faqTitle: 'Understanding Storm Damage Restoration', faqSub: 'Plain answers to the questions homeowners ask most after a storm hits, from board-up to cleanup, drying, rebuild, and insurance.', faqCtaLabel: 'Have a question we did not cover? Call us. We are available 24/7.',
    faq: [
      { q: 'Does homeowners insurance cover storm damage?', a: 'In most cases, yes. Sudden storm damage from wind, hail, fallen trees, and rain that gets in through a broken roof or window is usually covered by a standard homeowners policy. Flooding from rising water outside is a separate flood policy, not a standard one. We give you a free on-site assessment with a written scope so you know what you are dealing with, and we help sort out what your policy covers before any work begins.' },
      { q: 'What should I do right after a storm hits?', a: 'First, make sure everyone is safe and stay clear of downed power lines and weak spots like sagging ceilings. If it is safe, take photos and video of all the damage for your claim. Then call us at <a href="tel:9802773700">(980) 277‑3700</a>. We are available 24/7 and can get out fast to stop the damage from getting worse with an emergency board-up or roof tarp. Try not to throw anything away until it is documented, since your adjuster will want to see it.' },
      { q: 'Do you do emergency board-up and roof tarping?', a: 'Yes. This is often the first thing we do. Broken windows, blown-off doors, and holes in the roof let rain, wind, and animals in, which turns a small problem into a big one. We board up openings and tarp damaged roofs right away to keep your home secure and dry until the permanent <a href="/reconstruction">rebuild</a> is done. Acting fast here also protects your claim, since insurers expect you to prevent further damage.' },
      { q: 'Can you remove fallen trees and debris?', a: 'Yes. We safely remove fallen trees, broken limbs, and storm debris from your roof, yard, and inside the home. If a tree has come through the roof or a wall, we handle the removal and then start on the structural cleanup, board-up, and drying. A limb rarely stops at the roof, so we also rebuild what it lands on, <a href="/decks-and-porches">decks, porches, and rails</a> included. One crew handles the whole mess so you are not chasing down a separate tree service and a separate repair company.' },
      { q: 'How fast can you respond?', a: 'We answer the phone 24/7 and aim to be on site as fast as possible, day or night. Storm damage gets worse by the hour once water is getting in, so speed matters. As a local team based in Fort Mill, we serve homes across the area, including <a href="/">Fort Mill and the surrounding SC and NC towns</a>. Call us and we will get a crew moving.' },
      { q: 'Do you handle the whole insurance claim?', a: 'Yes. We document everything from the start with photos, moisture readings, and daily logs, and we write the estimate in Xactimate, the same pricing software your adjuster uses. That makes the line items match and moves the claim faster. We send it straight to your adjuster and handle the back-and-forth, so you can focus on your family instead of paperwork.' },
      { q: 'My roof leaked in the storm. Can you handle the water damage and the repairs?', a: 'Yes, both. When a storm lets water into your home, we treat it like any other <a href="/water-damage-restoration">water damage job</a>: pull out the water, dry the structure, and treat for mold so it does not spread inside walls and ceilings. Then we rebuild what was damaged: drywall, paint, <a href="/flooring-repair">flooring and subfloor</a>, and the <a href="/carpentry-trim">framing and trim</a> behind it. One crew and one project manager handle both the cleanup and the rebuild, which keeps the job on schedule.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Water Damage Restoration', text: 'Storm water inside? Full extraction, drying, and rebuild.', href: '/water-damage-restoration' },
      { title: 'Basement Flooding', text: 'Storms often flood basements. We clean it up fast.', href: '/basement-flooding' },
      { title: 'Sewage Cleanup', text: 'Storms can overwhelm sewer lines. We handle backups safely.', href: '/sewage-cleanup' },
      { title: 'Mold Removal', text: 'Storm moisture leads to mold. We find it and remove it.', href: '/mold-removal' }
    ] },
    reviewsTitle: 'Trusted After the Storm', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From storm cleanup to full rebuilds, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Storm Damage at Your Home? Talk to Our Team Now.', contactHeading: 'Get Storm Damage Help Now', contactDesc: 'A storm can leave your home soaked and torn open in minutes. Call or text for a fast response, or send us the details and we\'ll get right back to you.',
    areaTitle: 'We Respond Across the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with storm crews ready across York County and south Charlotte. Pick your city below for local help.', areaInfoHeading: 'Fast Storm Response Across the Region', areaInfoBlurb: 'When a storm hits, our crews reach most of York County and south Charlotte in under an hour.',
  },
  "sewage-cleanup": {
    hero: { emergencyTag: '24/7 Emergency Sewage Cleanup Response', subtitle: 'Toilet overflow, sewer line backup, or basement sewage? Raw sewage is a biohazard, so we treat it that way. We contain the mess, remove ruined materials, then disinfect, dry, and rebuild. One certified crew handles it from start to finish. We bill your insurance directly, so you pay your deductible and nothing beyond it.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Direct Insurance Billing'], secondaryCta: 'Request a Free Assessment' },
    timeline: { title: 'What Happens to Your Home After a Sewage Backup', sub: 'A sewage backup is a biohazard. Here\'s what happens inside your home when raw sewage is left to sit.', ctaLabel: 'The faster we start, the safer your home stays. Call anytime. We\'re here 24/7.', cards: [
      { badge: '0 – 60 Minutes', title: 'Black Water Spreads', text: 'Raw sewage carries bacteria and viruses. It soaks into carpet, drywall, and wood floors fast. The longer it sits, the more germs spread across your home.' },
      { badge: '1 – 24 Hours', title: 'Germs and Odor Set In', text: 'Bacteria multiply in warm, damp spots. A strong sewer smell fills the air. Soft materials like padding, drywall, and baseboards soak up waste and must come out.' },
      { badge: '24 – 48 Hours', title: 'Mold and Health Risk Grow', text: 'Mold starts on damp surfaces within a day or two. Germs from sewage can make people sick. Touching it or breathing the air becomes a real danger to your family.' },
      { badge: 'Our Response', title: 'We Make It Safe Again', text: 'We seal off the area, pump out the waste, and remove ruined porous materials. Then we use EPA-registered cleaners to disinfect, dry, and deodorize every surface.', resolve: true }
    ] },
    signs: { title: 'Signs of a Sewage Backup', sub: 'Sewage is black water. It carries bacteria and viruses, so it is a real health risk. If you spot any of these, stay clear and call us.', note: 'Not sure how bad it is? The inspection is free, and we handle the cleanup the safe way.', signs: ['Toilet overflowing with dirty water', 'Strong sewage or rotten egg smell', 'Waste water backing up into drains', 'Gurgling sounds from toilets or drains', 'Multiple drains clogging at once', 'Dark water on the basement floor', 'Water rising when you flush', 'A sump pump that stopped working', 'Sewage stains around floor drains', 'Soggy spots in the yard over the sewer line', 'Sinks draining slowly all over the house', 'Sewer flies or bugs near drains'] },
    scenarios: { title: 'Sewage Backed Up? We Clean It Safely.', sub: 'Sewage is Category 3 black water, and it\'s a real health risk. No matter the cause, we contain it, remove the waste, disinfect, dry, and rebuild. Here\'s what we get called for most.', ctaLabel: 'Sewage in your home right now? Don\'t touch it. It\'s a health risk. Call us 24/7.', scenarios: [
      { icon: 'hazard', title: 'Toilet Overflows', text: 'A clogged or overflowing toilet spreads black water across floors and into walls fast. We seal off the area, remove the waste, and disinfect every surface with EPA-registered products. Wet drywall and flooring that can\'t be cleaned get removed.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'hazard', title: 'Main Sewer Line Backups', text: 'When the main sewer line clogs, raw sewage pushes back up through drains, tubs, and toilets. This is a biohazard. We arrive in full protective gear, pump out the waste, sanitize, and deodorize so your home is safe again.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Failed Sump Pumps', text: 'When a sump pump quits, water and sewage flood the basement with no warning. We pump it out, remove ruined materials, disinfect, and run drying gear in the space. Then we help you avoid a repeat.', linkLabel: 'Learn more', href: '/basement-flooding' },
      { icon: 'hazard', title: 'Basement Sewage', text: 'Sewage in a basement soaks into floor joists, drywall, and anything stored down there. We contain the mess, remove contaminated porous materials, sanitize with antimicrobial, and dry the space fully to stop mold from taking hold.', linkLabel: 'Learn more', href: '/basement-flooding' },
      { icon: 'hazard', title: 'Sewage With Mold Growth', text: 'Sewage left wet for even a day can start growing mold. We disinfect the area, remove materials that can\'t be saved, and treat any mold we find so it doesn\'t spread through your home.', linkLabel: 'Learn more', href: '/mold-removal' },
      { icon: 'document', title: 'Insurance Claims & Rebuild', text: 'A sudden sewage backup is often covered, though sometimes you need a backup endorsement on your policy. We document everything, work with your adjuster, then rebuild what we tear out: drywall, flooring, and trim.', linkLabel: 'Learn more', href: '/water-damage-restoration' }
    ] },
    process: { title: 'How Professional Sewage Cleanup Works', sub: 'Sewage is Category 3 black water, full of bacteria and viruses. Here\'s what our IICRC-certified crew does at each step to make your home safe again and back up your insurance claim.', ctaLabel: 'Sewage is a health risk. Don\'t touch it. Our 24/7 crew handles it safely and documents every step for your claim.', steps: [
      { title: 'Make the Area Safe and Stop the Source', text: 'First we keep people away from the biohazard. We stop the flow by shutting off a backed-up line, a failed sump pump, or an overflowing toilet. Then we seal off the space so dirty water and germs don\'t spread to clean rooms.' },
      { title: 'Suit Up and Contain the Biohazard', text: 'Our crew wears full protective gear and sets up containment with plastic sheeting and air scrubbers. We map how far the sewage spread using moisture meters, so we treat every wet spot, including the ones you can\'t see.' },
      { title: 'Remove Waste and Contaminated Materials', text: 'We extract the sewage and haul out porous items it soaked (carpet, pad, drywall, and insulation). These hold germs and can\'t be saved. Removing them is the only safe way to stop the bacteria for good.' },
      { title: 'Disinfect, Dry, and Deodorize', text: 'We clean every surface with EPA-registered disinfectants to kill bacteria and viruses. Then commercial dehumidifiers and fans dry the structure. We deodorize to remove the smell and log daily moisture readings for your insurance claim.' },
      { title: 'Verify Clean, Then Rebuild', text: 'Once the area is dry and sanitized, we rebuild what we removed. Our own crew handles the drywall, trim, flooring, and subfloors. We take final readings to confirm your home is safe and dry before we close the job.' }
    ] },
    categories: { title: 'What Causes Sewage Backups', sub: 'Sewage can come back into your home in a few ways. Each one is a biohazard, but where it starts changes how fast it spreads and how much damage it does. Here are the most common causes we see.', note: 'Why this matters: No matter the cause, sewage is a biohazard with bacteria and viruses that can make your family sick. We arrive 24/7, contain the area, remove what can\'t be saved, and disinfect with EPA-registered products. We document everything for your insurance claim from day one.', categories: [
      { key: 'clean', number: 'Toilet Overflow', risk: 'Common', name: 'Toilet & Drain Overflow', desc: 'A clogged toilet or drain that backs up sends dirty water onto your floor. Even a small overflow with waste in it is black water. The germs soak into flooring fast, so it needs safe cleanup, not a mop and bucket.', sources: ['Clogged toilet', 'Blocked floor drain', 'Slow shower drains', 'Wipes or grease buildup', 'Tree roots in pipes'] },
      { key: 'grey', number: 'Sump Pump Failure', risk: 'Often Hidden', name: 'Failed Sump Pump', desc: 'A sump pump keeps your basement dry. When it dies or loses power in a storm, water and waste rise without warning. Many people don\'t notice until the floor is soaked, so the damage and germs spread before help arrives.', sources: ['Power loss in a storm', 'Worn-out pump motor', 'Stuck float switch', 'Pump too small for the job', 'No backup battery'] },
      { key: 'black', number: 'Main Line Backup', risk: 'Most Urgent', name: 'Main Sewer Line Backup', desc: 'When the main sewer line clogs or fails, raw sewage pushes back into the lowest drains, often a basement. This is the worst kind of backup. It needs full protective gear, EPA-registered disinfecting, and removal of soaked materials.', sources: ['Collapsed sewer line', 'City main backup', 'Heavy rain overload', 'Tree root blockage', 'Basement sewage flooding'] }
    ] },
    differentiators: { title: 'What Sets a Full-Service Sewage Cleanup Crew Apart', sub: 'Sewage is a biohazard. Some companies pump out the water and walk away. They skip the disinfecting, leave wet drywall behind, and never fix the smell. Then you hire a second crew to rebuild. Carolina Pro Restoration handles the whole job safely, from cleanup to rebuild, with one crew and one project manager.', rows: [
      { feature: 'Emergency sewage removal', others: 'yes', cpr: 'yes' },
      { feature: 'Containment to stop the spread', others: 'sometimes', cpr: 'yes' },
      { feature: 'EPA-registered disinfecting & sanitizing', others: 'sometimes', cpr: 'yes' },
      { feature: 'Removal of soaked, contaminated materials', others: 'no', cpr: 'yes' },
      { feature: 'Drying & deodorizing to kill the smell', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'Drywall, paint, trim & flooring rebuild', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Your Sewage Cleanup Claim, Handled From Day One', desc: 'A sudden sewage backup is often covered by insurance, though some policies need a sewer backup endorsement to pay out. We document the loss the right way and bill your insurance directly, so you can focus on your family while we handle the paperwork.', points: ['Photos of the damage taken the moment we arrive', 'A clear log of what was contaminated and removed', 'A detailed estimate your adjuster can approve fast', 'We talk to your adjuster directly, so you stay out of the middle', 'We bill your insurance directly, so you pay your deductible, not the balance'] },
    faqTitle: 'Understanding Sewage Cleanup', faqSub: 'Plain answers to the questions homeowners ask most about sewage backups, safety, drying, and insurance.', faqCtaLabel: 'Have a question we did not cover? Call us. We are available 24/7.',
    faq: [
      { q: 'Is a sewage backup dangerous to my health?', a: 'Yes. Sewage is Category 3 black water. It carries bacteria, viruses, and parasites that can make you very sick. The fumes are unsafe to breathe for long, too. Keep kids and pets away, do not walk through it, and do not try to clean it yourself. Call us and let a trained, equipped crew handle it. This is a biohazard, not a normal spill.' },
      { q: 'What should I do first when sewage backs up?', a: 'Get everyone out of the area and shut off the water if you can. Do not flush toilets or run sinks, since that adds more water. Turn off power to the wet area only if the panel is dry and safe to reach. Then call us. We answer 24/7 and can talk you through the next steps until our crew arrives.' },
      { q: 'How fast can you respond to a sewage emergency?', a: 'We offer 24/7 emergency response and aim to be on site fast. Sewage gets worse by the hour, so the sooner we start, the more we can save and the lower the health risk. When you call, we head your way right away and bring the gear to contain and remove the mess on the first visit.' },
      { q: 'Who pays when a sewer backs up into your home?', a: 'Usually your homeowners insurance, but only if your policy has a "sewer backup" or "water backup" endorsement. Many standard policies leave it out, and coverage and limits vary, so check your policy. We give you a free on-site assessment with a written scope and clear photos. If you file, we document everything for your adjuster and handle each step of the claim.' },
      { q: 'What does the sewage cleanup process look like?', a: 'First we set up containment so the contamination does not spread. Then we remove the standing sewage and waste, and pull out porous items that soaked it up, like carpet, pad, and ruined drywall. Next we clean and disinfect with EPA-registered products, dry the structure, and deodorize so the smell is gone. Last comes the rebuild. If the water reached your basement, see our <a href="/basement-flooding">basement flooding</a> page too.' },
      { q: 'Why do you throw away carpet and other soaked items?', a: 'Sewage soaks deep into soft, porous materials. Carpet, pad, padding, insulation, and wet drywall cannot be fully cleaned once black water gets in. The safe move is to remove and replace them. We save hard surfaces and structure when we can, but anything that holds the contamination has to go to protect your family\'s health.' },
      { q: 'Will sewage cause mold, and do you handle the rebuild?', a: 'Yes, the moisture left behind can grow mold within a day or two if it is not dried fast. We dry the structure, treat surfaces, and check moisture daily until it is back to normal. If mold has already set in, see our <a href="/mold-removal">mold removal</a> page. And yes, we do the full rebuild too, so one crew takes you from cleanup to a finished, restored home.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Water Damage Restoration', text: 'Beyond the sewage, we dry the structure and rebuild what was damaged.', href: '/water-damage-restoration' },
      { title: 'Basement Flooding', text: 'Sewer backups often hit the basement first. We pump and sanitize.', href: '/basement-flooding' },
      { title: 'Mold Removal', text: 'Contaminated water breeds mold fast. We remove it at the source.', href: '/mold-removal' }
    ] },
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From emergency sewage cleanup to full rebuilds, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Sewage Backup? Don\'t Touch It — Call Our Team Now.', contactHeading: 'Get Sewage Cleanup Help Now', contactDesc: 'A sewage backup is a health hazard, and it gets worse by the hour. Call or text for a fast response, or send us the details and we\'ll get right back to you.',
    areaTitle: 'We Respond Across the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with crews across York County and the south Charlotte area. Pick your city below for local details.', areaInfoHeading: 'Fast, Safe Sewage Response', areaInfoBlurb: 'Sewage is a health risk, so we move fast. Our trucks reach most of York County and south Charlotte in under an hour, 24/7.',
  },
  "burst-pipe-repair": {
    hero: { emergencyTag: '24/7 Emergency Burst Pipe Response', subtitle: 'Frozen or burst pipe? Shut off your water, then call us. We extract the water, dry out walls and floors, stop mold, and fix the pipe and the damage it caused, all with one certified crew from cleanup to rebuild. We work directly with your insurance on covered claims.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Direct Insurance Billing'], secondaryCta: 'Request a Free Assessment' },
    timeline: { title: 'What Happens After a Pipe Bursts', sub: 'A burst pipe pushes out water fast, gallons every minute. Here\'s what happens inside your home if it isn\'t shut off and dried right away.', ctaLabel: 'The faster we start, the more we can save. Call anytime. We\'re here 24/7.', cards: [
      { badge: '0 – 60 Minutes', title: 'Water Floods Out', text: 'A broken supply line can spill many gallons a minute. Water pools on the floor, runs under walls, and soaks into carpet and drywall before you even spot the leak.' },
      { badge: '1 – 24 Hours', title: 'Water Wicks Into Walls', text: 'Water climbs up drywall and soaks the studs. Wood floors cup and lift. Ceilings below the burst sag and stain as water drips down through the structure.' },
      { badge: '24 – 48 Hours', title: 'Mold Starts to Grow', text: 'Mold takes hold on damp drywall, studs, and insulation. It grows behind walls where you can\'t see it. Repair costs climb fast once mold sets in.' },
      { badge: 'Our Response', title: 'We Stop the Damage', text: 'We help you shut off the water, then pump out the flood. Powerful fans and dehumidifiers dry every wet spot we find with thermal cameras. We treat for mold, then fix the pipe, wall, and floor.', resolve: true }
    ] },
    signs: { title: 'Signs of a Burst Pipe', sub: 'A burst pipe spreads water fast. The first move is to shut off your main water valve. Then call us. If you spot any of these signs, act right away.', note: 'Not sure how far the water spread? The inspection is free, and we\'ll find every wet spot.', signs: ['Water gushing or pooling fast', 'No water or weak water pressure', 'Water stains on walls or ceilings', 'Banging or rattling pipes', 'A sudden jump in your water bill', 'Damp, musty, or sewer-like smell', 'Wet spots near a frozen pipe', 'Warped or buckling floors', 'Bulging or soft drywall', 'Puddles under sinks or appliances', 'Rusty or discolored water', 'Dripping near the water heater'] },
    scenarios: { title: 'Burst a Pipe? We Stop the Damage.', sub: 'A broken pipe floods a home in minutes. Shut off your water, then call us. We extract the water, dry the structure, and rebuild the wall. Here\'s what we fix every week.', ctaLabel: 'Pipe broke and water is spreading? Don\'t wait. Every hour soaks more of your home.', scenarios: [
      { icon: 'snowflake', title: 'Frozen & Burst Pipes', text: 'When water freezes, it swells and splits the pipe. The break often shows up when it thaws. We extract the water, dry the wall and floor, then fix the pipe and rebuild what we open up. Most policies cover a sudden burst.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Supply Line Breaks', text: 'A cracked supply line can dump hundreds of gallons before anyone notices. Water spreads fast and wicks up into walls. We pull out what\'s soaked, dry the structure, and rebuild the wall and pipe in one go.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Water Heater Failures', text: 'An old water heater can split or leak at the tank and flood the room around it. We extract the water, dry the cabinets and subfloor, and rebuild the damaged area: flooring, drywall, and trim.', linkLabel: 'Get help now', href: '/contact-us' },
      { icon: 'droplet', title: 'Appliance Line Failures', text: 'Washer hoses, dishwasher lines, and fridge lines crack with no warning. They soak floors and cabinets fast. We dry the cavity, treat for mold, and put the room back together.', linkLabel: 'Learn more', href: '/water-damage-restoration' },
      { icon: 'droplet', title: 'Pipe Breaks in Basements', text: 'A burst pipe in the basement pools fast and soaks the foundation and stored items. We pump it out, run dehumidifiers, and dry the space before damage spreads or mold sets in.', linkLabel: 'Learn more', href: '/basement-flooding' },
      { icon: 'mold', title: 'Hidden Pipe Leaks & Mold', text: 'A slow leak inside a wall can drip for weeks before you see it. By then mold may have started. We find the full reach with thermal cameras, dry it out, and remove any mold we find.', linkLabel: 'Learn more', href: '/mold-removal' }
    ] },
    process: { title: 'How We Handle a Burst Pipe, Step by Step', sub: 'A burst pipe spreads water fast. Here\'s what our IICRC-certified crew does the moment we arrive, and why each step protects your home and your insurance claim.', ctaLabel: 'Pipe burst? Shut off your water, then call us. We\'re on call 24/7 and document every step.', steps: [
      { title: 'Shut Off the Water and Make It Safe', text: 'The first job is to stop the flow. We shut off the main water valve so the pipe stops spilling. We also check for any wet outlets or panels and cut power if needed. Stopping the source keeps the area from flooding again while we work.' },
      { title: 'Find Every Wet Spot', text: 'Water from a burst pipe wicks into walls and under floors fast. We scan with thermal cameras and moisture meters to map exactly where it went. That map shows us where to dry, and it gives your adjuster the proof they need to approve the claim.' },
      { title: 'Pull Out the Water and Dry It', text: 'We use truck-mounted extractors that move over 200 gallons an hour, then set commercial dehumidifiers and fans based on the moisture map. Fast drying stops mold before it can start. That matters, since mold can grow in 24 to 48 hours.' },
      { title: 'Daily Checks and Insurance Photos', text: 'We come back every day to log the moisture readings. Those daily logs, plus time-stamped photos, give your insurance company the proof they need. A sudden pipe burst is almost always covered, and good records keep the claim moving.' },
      { title: 'Fix the Pipe, Rebuild, and Verify', text: 'Once everything hits target dryness, we repair the broken pipe and rebuild the wall or area around it. Drywall, paint, trim, cabinets, flooring, subfloors: our own crew does all of it. We take final readings to confirm it\'s dry before we close the job.' }
    ] },
    categories: { title: 'Common Causes of Burst Pipes', sub: 'Most burst pipes come from a few clear causes. Knowing the cause helps us find the leak fast, stop the water, and dry your home before mold can start.', note: 'First move: shut off the water. Find your main shut-off valve and turn it off, then call us. We bring 24/7 emergency extraction, structural drying, and full repair of the pipe, wall, and any damage left behind. A sudden pipe burst is almost always covered by homeowners insurance, and we document everything for your claim. Need more help? See our water damage restoration , basement flooding , and mold removal services, or contact us or call (980) 277-3700.', categories: [
      { key: 'clean', number: 'Frozen Pipes', risk: 'Most Common in Winter', name: 'Winter Freeze', desc: 'When water inside a pipe freezes, it expands and cracks the pipe. The break often shows up when things thaw and water starts flooding out. Pipes in attics, crawl spaces, and outside walls freeze first.', sources: ['Attic pipes', 'Crawl space lines', 'Outside walls', 'Garage plumbing', 'Outdoor spigots'] },
      { key: 'grey', number: 'Supply Lines', risk: 'Often Hidden', name: 'Supply-Line Breaks', desc: 'The small hoses and lines that feed your fixtures can crack, loosen, or wear out over time. A break behind a wall or under a sink can leak for hours before you notice, soaking floors and drywall.', sources: ['Under-sink hoses', 'Toilet supply lines', 'In-wall piping', 'Old corroded pipe', 'Loose fittings'] },
      { key: 'black', number: 'Appliance Lines', risk: 'Most Urgent', name: 'Water Heater & Appliances', desc: 'A failed water heater or a burst washer or fridge line can dump gallons of water fast. These often let go while you are away, so the damage spreads across rooms before anyone shuts off the water.', sources: ['Burst water heater', 'Washing machine hose', 'Fridge ice-maker line', 'Dishwasher line', 'Aging connectors'] }
    ] },
    differentiators: { title: 'What Sets a Full-Service Burst Pipe Team Apart', sub: 'Most companies only do the emergency part (pull out the wet drywall, dry the floor) and then leave. You still need someone to fix the broken pipe, close the wall, and repaint. Carolina Pro Restoration handles the cleanup and the rebuild with one crew and one project manager.', rows: [
      { feature: 'Emergency water extraction', others: 'yes', cpr: 'yes' },
      { feature: 'Structural drying with daily monitoring', others: 'sometimes', cpr: 'yes' },
      { feature: 'Burst pipe and wall rebuild', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'Thermal imaging to find hidden water', others: 'no', cpr: 'yes' },
      { feature: 'Direct insurance billing (Xactimate)', others: 'sometimes', cpr: 'yes' },
      { feature: 'One dedicated project manager', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Your Burst Pipe Repair Claim, Handled From Day One', desc: 'A sudden pipe burst is almost always covered by homeowners insurance. Adjusters price every job in Xactimate. When a contractor writes the estimate in another format, it creates back-and-forth that can delay your claim by weeks. We write every line in Xactimate from the start, so your adjuster can approve it fast.', points: ['Damage photos taken when we arrive and every day after', 'Moisture readings logged daily at every wet point', 'Xactimate estimate written to match your adjuster', 'We talk to your adjuster directly, so you stay out of the middle', 'We bill your insurance directly, so you pay your deductible, not the balance'] },
    faqTitle: 'Understanding Burst Pipe Repair', faqSub: 'Plain answers to the questions homeowners ask most about burst pipes, water cleanup, drying, and insurance.', faqCtaLabel: 'Have a question we did not cover? Call us. We are available 24/7.',
    faq: [
      { q: 'What should I do first when a pipe bursts?', a: 'Shut off the water. Find your main water valve and turn it off so no more water comes in. Next, switch off power to any rooms that are wet. Then call us. Water spreads fast and soaks into walls and floors within minutes, so the sooner the supply is off and we are on the way, the less damage you face. We answer 24/7.' },
      { q: 'Does homeowners insurance cover a burst pipe?', a: 'Almost always, yes. A sudden, accidental pipe burst is one of the most common covered claims on a homeowners policy. That includes frozen pipes, supply-line breaks, and water-heater or appliance line failures. We give you a free on-site assessment with a written scope, then handle the whole claim for you, including the photos and daily drying logs your adjuster needs.' },
      { q: 'Why do pipes burst in winter, and is the water safe?', a: 'When water freezes inside a pipe it expands and cracks the pipe open. Once it thaws, water pours out. The water from a supply line is usually clean at first, but it gets dirty fast as it soaks into floors, walls, and insulation. If it sits, it can grow bacteria and mold. We treat every job as time-sensitive to keep the water from turning into a health risk.' },
      { q: 'How fast can you get to my home?', a: 'We are on call 24 hours a day, 7 days a week, and we aim to be at your door fast. A burst pipe is an emergency because water keeps spreading and wicking up into drywall the whole time it sits. We bring truck-mounted extractors and drying gear with us, so we can start pulling out water as soon as we arrive.' },
      { q: 'What does the burst pipe cleanup process look like?', a: 'First we stop the source and remove all the standing water with truck-mounted extractors. Then we set up air movers and dehumidifiers to dry the structure, and we treat the framing and subfloor to prevent mold. We use thermal cameras to find water hidden in walls. Once everything is dry, we repair the pipe, the wall, and any flooring, then handle the full rebuild. Learn more about our full <a href="/water-damage-restoration">water damage restoration</a> service.' },
      { q: 'How long does it take to dry everything out?', a: 'Most homes dry in three to five days, but it depends on how much water there was and how far it spread. We measure moisture every day in the framing, subfloor, and drywall. The drying is done when every reading is back to normal for that material. You get a final drying report with all the numbers before we start any rebuild work.' },
      { q: 'Will a burst pipe cause mold, and do you handle the rebuild?', a: 'Mold can start growing within 24 to 48 hours if water is left to sit, which is why we move fast and dry the structure completely. If mold has already taken hold, we offer <a href="/mold-removal">mold removal</a> too. And yes, we do the full rebuild: new drywall, paint, flooring, and trim, all with one crew and one project manager. If the burst flooded a lower level, see our <a href="/basement-flooding">basement flooding</a> page.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Water Damage Restoration', text: 'A burst pipe is a water-damage job. We extract, dry, and rebuild.', href: '/water-damage-restoration' },
      { title: 'Basement Flooding', text: 'Pipes near the basement can flood it fast. We pump it out.', href: '/basement-flooding' },
      { title: 'Mold Removal', text: 'Hidden moisture from a leak grows mold. We remove it and find the source.', href: '/mold-removal' }
    ] },
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From fast water shut-off to burst pipe repair and full rebuilds, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Pipe Burst in Your Home? Talk to Our Team Now.', contactHeading: 'Get Burst Pipe Repair Help Now', contactDesc: 'A burst pipe floods fast and soaks into walls and floors. Shut off your water, then call or text us for a quick response. We extract the water, dry the structure, and fix the pipe.',
    areaTitle: 'We Respond Across the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with crews across York County and the south Charlotte area. A burst pipe spreads fast, so pick your city below and call us right away.', areaInfoHeading: 'Fast Help When a Pipe Bursts', areaInfoBlurb: 'Our trucks reach most of York County and south Charlotte in under an hour. We are on call 24/7 to stop the water and dry your home.',
  },
  "basement-flooding": {
    hero: {
      emergencyTag: '24/7 Basement Flood Help in Fort Mill',
      subtitle: 'Call a water damage restoration company first: before your insurer, and alongside a plumber if a pipe is still leaking. The water has to come out and the structure has to dry before anything else matters. In Fort Mill and York County, that\'s Carolina Pro Restoration at <a href="tel:9802773700">(980) 277-3700</a>, 24/7.',
      trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'Direct Insurance Billing'],
      secondaryCta: 'Request a Free Assessment',
    },
    proof: [
      { icon: 'shield', label: 'BBB Accredited', detail: 'Accredited Business in Good Standing' },
      { icon: 'check', label: 'SC Licensed & Insured', detail: 'IICRC Certified Technicians' },
      { icon: 'clock', label: 'Xactimate Estimates', detail: 'Same Software Your Adjuster Uses' },
      { icon: 'pin', label: 'Based in Fort Mill', detail: 'York & Lancaster Counties · 24/7' },
    ],
    guide: [
      { tag: 'h2', html: 'Who to Call, by Situation' },
      { tag: 'h3', html: '1. Water is still coming in from a pipe' },
      { tag: 'p', html: 'Shut off the main water valve, then call us. We extract the water, dry the structure, and repair the damage. See <a href="/burst-pipe-repair">burst pipe repair</a>. If the source needs a plumber, we\'ll tell you on site.' },
      { tag: 'h3', html: '2. Sewage or a floor drain backed up' },
      { tag: 'p', html: 'Call a restoration company, not a plumber alone. A plumber can clear the line, but sewage is Category 3 black water, a biohazard that needs protective gear, removal of everything porous it touched, and disinfection. Keep people out, don\'t flush or run water, and see <a href="/sewage-cleanup">sewage cleanup</a>.' },
      { tag: 'h3', html: '3. Standing water after rain, a failed sump pump, or groundwater' },
      { tag: 'p', html: 'Call a restoration company. The water needs pumping and dehumidifiers before mold starts in 24 to 48 hours. Once it\'s dry, <a href="/waterproofing">basement waterproofing</a> deals with how it got in.' },
      { tag: 'h3', html: '4. Water near the electrical panel, or you smell gas' },
      { tag: 'p', html: 'Don\'t go down the stairs. If you smell gas, leave the house and call 911 or your gas company from outside. If water is near the panel or outlets and you can\'t cut power without standing in it, call your power company. Once it\'s safe, call us.' },
      { tag: 'h3', html: '5. When to call your insurance company' },
      { tag: 'p', html: 'After the water is stopped and documented, not before you act. Waiting on a claim number while water sits makes the loss bigger. We photograph everything as found, log daily moisture readings, write the estimate in Xactimate, and bill your carrier directly.' },
      { tag: 'h2', html: 'What to Do in the First Hour' },
      { tag: 'li', html: 'Cut power to the basement at the breaker, but only if you can reach the panel without standing in water.' },
      { tag: 'li', html: 'Stop the source if it\'s safe to reach: the main shutoff for a supply line, or the breaker for a failed sump pump.' },
      { tag: 'li', html: 'Stay out of water that is discolored, smells, or could be sewage.' },
      { tag: 'li', html: 'Lift what you can off the floor. Cardboard wicks water up within minutes.' },
      { tag: 'li', html: 'Photograph the damage before moving much, since your adjuster wants to see it as found.' },
      { tag: 'li', html: 'Call us at <a href="tel:9802773700">(980) 277-3700</a>. We answer 24 hours a day, and our rates are the same at 2am, on a Sunday, or on a holiday.' },
      { tag: 'p', html: 'We serve <a href="/">Fort Mill</a>, <a href="/water-damage-restoration-tega-cay-sc">Tega Cay</a>, <a href="/water-damage-restoration-rock-hill-sc">Rock Hill</a>, and <a href="/water-damage-restoration-indian-land-sc">Indian Land</a>. If your home sits on a crawl space rather than a basement, see <a href="/crawlspace">crawl space water damage</a> instead.' },
    ],
    process: {
      title: 'How We Clean Up a Flooded Basement',
      sub: 'The same five steps on every job, each one documented for your insurance claim.',
      ctaLabel: 'Every step is documented, so your claim stays on track from day one.',
      steps: [
        { title: 'Make It Safe and Stop the Water', text: 'We cut power to the wet area and stop the source (a broken line, or a backup pump if the sump failed).' },
        { title: 'Map Every Wet Spot', text: 'Thermal cameras and moisture meters show where water went inside walls and under flooring. That becomes the drying plan and your adjuster\'s proof.' },
        { title: 'Pump Out and Dry', text: 'Truck-mounted extractors clear the water, then commercial dehumidifiers and air movers dry the slab and framing. Antimicrobial treatment helps stop mold.' },
        { title: 'Check Daily Until It\'s Dry', text: 'We log moisture readings and photos daily. Most basements dry in three to five days, and nothing is closed up until the readings say dry.' },
        { title: 'Rebuild What Came Out', text: 'Our own crew replaces the drywall, trim, and flooring that came out, with one project manager start to finish.' },
      ],
    },
    costDetail: [
      { tag: 'h3', html: 'What moves the number' },
      { tag: 'p', html: '<strong>Finished or unfinished.</strong> A finished basement adds drywall, insulation, trim, and flooring that absorb water and come out, so the same flood costs two to three times more, nearly all of it rebuild.' },
      { tag: 'p', html: '<strong>The water category.</strong> Clean supply-line water (Category 1) can often be dried in place. Contaminated water (Category 2) means porous materials come out; with sewage (Category 3), everything porous it touched goes.' },
      { tag: 'p', html: '<strong>How high the flood cut goes.</strong> We cut drywall to the height moisture reached: commonly two feet, sometimes four.' },
      { tag: 'p', html: '<strong>What doesn\'t move it:</strong> the hour you call. Waiting until Monday does, because Monday is on the far side of the mold window.' },
    ],
    causes: [
      { tag: 'h2', html: 'Common Causes of Basement Flooding in York County' },
      { tag: 'p', html: 'Basements are less common around Fort Mill than crawl spaces and slab foundations, so the ones we see are often finished lower levels. That\'s why a flood here tends to mean a rebuild, not just a dry-out. The causes come down to four things.' },
      { tag: 'h3', html: 'Clay soil that holds water against the walls' },
      { tag: 'p', html: 'York County\'s red clay drains slowly. After heavy rain it stays saturated for days and pushes water through foundation cracks and the seam where wall meets slab. Often you get a damp corner and a musty smell before it\'s standing water.' },
      { tag: 'h3', html: 'Sump pumps that fail when the storm hits' },
      { tag: 'p', html: 'Summer thunderstorms and the tropical systems that reach the Carolinas in late summer and fall bring the heaviest rain, along with the power outages that stop a sump pump right when it\'s needed. A battery backup is the fix.' },
      { tag: 'h3', html: 'Water heaters and supply lines' },
      { tag: 'p', html: 'A failed water heater or a split washer hose can dump hundreds of gallons before anyone goes downstairs. Fort Mill homes built in the early 2000s with Dura-PEX plumbing are now in their fitting-failure years.' },
      { tag: 'h3', html: 'Sewer and drain backups' },
      { tag: 'p', html: 'Heavy rain can overload sewer lines and push water back up through a basement floor drain, and roots or a clog in the main line do the same in dry weather. Either way it\'s Category 3 water, so call before you clean.' },
    ],
    insurance: {
      title: 'Your Basement Flooding Insurance Claim',
      desc: 'Coverage depends on where the water came from. A sudden failure inside the house (a burst supply line, a failed water heater, a washer hose) is usually covered. Groundwater and surface flooding from outside generally need a separate flood policy, and sump pump failure or sewer backup is often covered only with that endorsement. We tell you which applies before work starts.',
      points: ['Damage photos taken when we arrive and every day after', 'Moisture readings logged daily on walls, floors, and framing', 'Xactimate estimate written to match your adjuster', 'We talk to your adjuster directly, so you stay out of the middle', 'We bill your insurance directly, so you pay your deductible, not the balance'],
    },
    faqTitle: 'Basement Flooding FAQs',
    faqSub: 'Straight answers for Fort Mill and York County homeowners.',
    faqCtaLabel: 'Have a question we did not cover? Call us. We are available 24/7.',
    faq: [
      { q: 'Who do I call when my basement floods?', a: 'Call a water damage restoration company first. The water has to be out and the structure drying within 24 to 48 hours to keep mold from starting. If a pipe is still leaking, shut off the main and call a plumber alongside us. In Fort Mill and York County, call Carolina Pro Restoration at (980) 277-3700, 24/7.' },
      { q: 'Should I call a plumber or a restoration company for a flooded basement?', a: 'Usually both, for different jobs. A plumber fixes the source, like a broken pipe or a clogged sewer line. A restoration company removes the water, dries the basement, and repairs the damage. If you only call one, call the restoration company. We\'ll tell you on site whether you also need a plumber.' },
      { q: 'Who do I call for a flooded basement at night or on a weekend?', a: 'The same 24/7 line: (980) 277-3700. We answer around the clock, including holidays, and our rates are the same at 2am as they are on a Tuesday afternoon.' },
      { q: 'Should I call my insurance company before a restoration company?', a: 'No. Stop the water and get it out first. Your policy expects you to prevent further damage. Take photos, call us, and then open the claim. We document the loss and bill your insurance directly, so on covered work you pay your deductible and nothing beyond it.' },
      { q: 'What does it cost to clean up a flooded basement?', a: 'An unfinished basement with clean water caught early usually runs $2,000 to $5,000 for extraction and drying. A finished basement with multiple rooms affected typically runs $5,000 to $15,000 for cleanup and rebuild together. Sewage, or water that sat for days, starts around $15,000. The inspection that produces your firm number is free.' },
      { q: 'Does homeowners insurance cover a flooded basement?', a: 'It depends on the cause. A sudden burst pipe or failed appliance is usually covered. Groundwater, heavy rain coming in from outside, or a rising creek usually needs a separate flood policy. Sump pump failure and sewer backup are often covered only if you added that endorsement.' },
    ],
    hideReviews: true,
    reviewsTitle: 'Trusted by Fort Mill Homeowners',
    reviewsSub: 'Rated 4.9 stars across 40+ Google reviews.',
    finalCta: 'Water in Your Basement? Call Our Team Now.',
    contactHeading: 'Get Basement Flooding Help Now',
    contactDesc: 'A flooded basement only gets worse the longer it sits. Call or text for a fast response, or send us the details and we\'ll get right back to you.',
    areaTitle: 'Basement Flood Cleanup Across York & Lancaster Counties',
    areaSub: 'Based in Fort Mill, SC, with crews across York and Lancaster counties.',
    areaInfoHeading: 'Fast Help When Your Basement Floods',
    areaInfoBlurb: 'Our trucks reach Fort Mill and the surrounding towns in under 35 minutes, and the rest of York County in under an hour, day or night.',
    areaCities: [
      { label: 'Fort Mill, SC', href: '/' },
      { label: 'Tega Cay, SC', href: '/water-damage-restoration-tega-cay-sc' },
      { label: 'Rock Hill, SC', href: '/water-damage-restoration-rock-hill-sc' },
      { label: 'Indian Land, SC', href: '/water-damage-restoration-indian-land-sc' },
      { label: 'Lake Wylie, SC', href: '/water-damage-restoration-lake-wylie-sc' },
      { label: 'Clover, SC', href: '/water-damage-restoration-clover-sc' },
      { label: 'York, SC', href: '/water-damage-restoration-york-sc' },
      { label: 'Lancaster, SC', href: '/water-damage-restoration-lancaster-sc' },
    ],
    serviceSchema: {
      serviceType: 'Basement Flooding Cleanup',
      areaServed: ['Fort Mill, SC', 'Tega Cay, SC', 'Rock Hill, SC', 'Indian Land, SC', 'Lake Wylie, SC', 'Clover, SC', 'York, SC', 'Lancaster, SC'],
    },
    cost: {
      title: 'What a Flooded Basement Costs to Fix',
      sub: 'Typical Carolinas ranges to help you plan. They are not a quote. Your exact price comes after the free inspection, in writing, before any work starts.',
      note: 'Typical ranges, not a quote. What moves the number is below. Financing is available.',
      rows: [
        { name: 'Emergency assessment with moisture mapping', range: 'Free' },
        { name: 'Water extraction and structural drying (unfinished basement, clean water, caught early)', range: '$2,000\u2013$5,000' },
        { name: 'Reconstruction after drying: drywall, insulation, trim, paint, flooring', range: '$1,500\u2013$4,000' },
        { name: 'Finished basement, multiple rooms, or Category 2 water (cleanup and rebuild together)', range: '$5,000\u2013$15,000' },
        { name: 'Whole-basement loss, sewage (Category 3), or water that sat for days', range: '$15,000\u2013$30,000 and up' },
        { name: 'Mold remediation where growth has already started', range: '$6,000\u2013$15,000' },
        { name: 'Sump pump replacement with battery backup', range: '$1,200\u2013$3,500' },
        { name: 'Interior perimeter drainage so it does not happen again', range: '$4,000\u2013$12,000' },
        { name: 'Foundation crack repair', range: '$400\u2013$1,500 per crack' },
      ],
    },
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Waterproofing', text: 'Stop water from getting into the basement in the first place.', href: '/waterproofing' },
      { title: 'Crawl Space Encapsulation', text: 'Seal out the moisture under your home for good.', href: '/crawlspace' },
      { title: 'Water Damage Restoration', text: 'Full dry-out and rebuild after a basement flood.', href: '/water-damage-restoration' },
      { title: 'Mold Removal', text: 'Remove the mold that standing water leaves behind.', href: '/mold-removal' }
    ] },
  },
  "mold-removal": {
    hero: { emergencyTag: 'Healthy Air Starts With Proper Mold Removal', subtitle: 'Found mold in a bathroom, basement, crawl space, or behind a wall? We test, contain the area, scrub the air with HEPA filters, safely remove what is damaged, and fix the moisture source so it does not come back. IICRC certified crews who protect your home and your family\'s health.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'BBB Accredited Business'], secondaryCta: 'Request a Free Inspection' },
    timeline: { title: 'How Mold Builds Up in Your Home', sub: 'Mold doesn\'t show up overnight. It starts with hidden moisture and slowly spreads. Here\'s how a small damp spot turns into a real health problem, and how we stop it.', ctaLabel: 'Worried about mold or a musty smell? Get a free inspection from our certified team.', cards: [
      { badge: 'It Starts Damp', title: 'Moisture Builds Up', text: 'A small leak, high humidity, or a damp crawl space gives mold what it needs. Bathrooms, basements, and walls stay wet long after you notice. You often can\'t see the moisture at all.' },
      { badge: '24 – 48 Hours', title: 'Mold Takes Hold', text: 'Mold can start to grow in a day or two on damp drywall, wood, and insulation. It spreads behind walls, under floors, and in attics where the air stays still and dark.' },
      { badge: 'Health Effects', title: 'The Air Gets Worse', text: 'Mold spores float into the air you breathe. They can trigger allergies, asthma, coughing, and eye or skin irritation. A musty smell often means a bigger problem hides inside.' },
      { badge: 'Our Response', title: 'We Remove It Safely', text: 'Our IICRC team seals off the area and uses HEPA air scrubbers and negative air. We remove moldy materials, treat surfaces, and fix the moisture source so it does not come back.', resolve: true }
    ] },
    signs: { title: 'Signs You Have a Mold Problem', sub: 'Mold often hides before you see it. If you notice any of these signs at home, it is time to have us take a look.', note: 'Not sure if it is mold? The inspection is free. We test, find the source, and tell you what is going on.', signs: ['A musty, earthy smell', 'Black, green, or white spots', 'Fuzzy growth on walls', 'Stuffy nose or sneezing at home', 'Worse asthma or allergies', 'Itchy eyes, throat, or skin', 'Damp spots in the bathroom', 'A wet or smelly basement', 'Mold under a crawl space', 'Stains left after a water leak', 'Peeling paint or bubbling walls', 'High humidity that will not drop'] },
    scenarios: { title: 'Where Mold Hides & Why It Spreads', sub: 'Mold needs moisture to grow. Find the wet spot and you find the mold. Here are the places we check most, and how we remove it the right way.', ctaLabel: 'See mold or smell a musty odor? Mold spreads, so the sooner we test, the safer your home.', scenarios: [
      { icon: 'droplet', title: 'Bathrooms & Damp Rooms', text: 'Showers, sinks, and poor airflow keep walls and ceilings damp. Mold grows behind tile and under flooring. We find the source, set up containment, and use HEPA air scrubbers to clean the air while we work.', linkLabel: 'Book a free inspection', href: '/contact-us' },
      { icon: 'mold', title: 'Basements With High Humidity', text: 'Basements stay cool and damp, so mold takes hold on walls, boxes, and framing. We test for moisture, remove what is contaminated, and treat the area. Then we help fix the leak or humidity that started it.', linkLabel: 'See basement help', href: '/basement-flooding' },
      { icon: 'droplet', title: 'Crawl Spaces Under the Home', text: 'Damp crawl spaces feed mold on floor joists and subfloor. That musty air rises into your living space. We clean and treat the wood, then address the moisture so the mold does not come back.', linkLabel: 'Crawl space cleanup', href: '/crawlspace' },
      { icon: 'droplet', title: 'Attics & Roof Leaks', text: 'A small roof leak soaks insulation and decking for weeks. Mold spreads before you ever see a stain. We use IICRC-certified methods to remove it safely, then dry the space and treat the surfaces.', linkLabel: 'Book a free inspection', href: '/contact-us' },
      { icon: 'mold', title: 'Hidden Mold Behind Walls', text: 'Slow plumbing leaks let mold grow inside the wall, out of sight. You may notice a musty smell or worse allergies first. We seal the area, remove the bad drywall, and treat the studs with antimicrobial.', linkLabel: 'Book a free inspection', href: '/contact-us' },
      { icon: 'mold', title: 'Mold After a Water Leak', text: 'Mold can start within 24 to 48 hours of a water leak. If your home flooded or a pipe broke, mold may already be growing. We dry it out fast, then remove and treat any mold to keep your air clean.', linkLabel: 'Water damage repair', href: '/water-damage-restoration' }
    ] },
    process: { title: 'How Professional Mold Remediation Works', sub: 'Killing surface mold is not enough. Our IICRC-certified crew safely removes the mold, cleans the air, and fixes the moisture that caused it.', ctaLabel: 'A free inspection is the first step toward cleaner air and a healthier home. We find the cause, not just the mold.', steps: [
      { title: 'Inspect and Test the Mold', text: 'We start by finding where the mold is and how far it has spread. We check bathrooms, basements, crawl spaces, attics, and behind walls. Testing tells us what we are dealing with so we build the right plan for your home.' },
      { title: 'Find the Moisture Source', text: 'Mold needs water to grow. We use moisture meters and FLIR thermal imaging cameras to track the leak, humidity, or hidden damp spot feeding it. They find moisture behind walls without demolition. Find the water and you stop the mold from coming back.' },
      { title: 'Seal Off the Area', text: 'We build containment with plastic sheeting and run negative air machines. This keeps mold spores from spreading to clean rooms while we work. HEPA air scrubbers clean the air so you and your family breathe easier.' },
      { title: 'Remove Mold and Treat Surfaces', text: 'We safely take out drywall, insulation, and other materials too damaged to save. Then we HEPA vacuum and apply an antimicrobial treatment to stop new growth. Bleach does not reach mold inside porous materials. Proper removal does.' },
      { title: 'Repair the Source and Verify', text: 'We fix the leak or damp problem so the mold cannot return. Then we rebuild what we removed: drywall, paint, trim, and flooring. A final check confirms the area is clean, dry, and safe before we close the job.' }
    ] },
    categories: { title: 'Common Causes of Mold', sub: 'Mold needs moisture to grow. Find the water and you usually find the mold. Here are the three causes we see most in homes around Fort Mill.', note: 'Why this matters: Mold is a moisture problem, not just a surface stain. Bleach may lighten what you see, but it won\'t stop mold that lives inside walls, wood, or insulation. We find the water source, fix it, and remove the mold the right way, so it doesn\'t come back. Need help with the root cause? See our water damage restoration , crawl space , and waterproofing services.', categories: [
      { key: 'clean', number: 'Damp Air', risk: 'Common', name: 'High Humidity', desc: 'Warm, humid air feeds mold in bathrooms, kitchens, and laundry rooms. Steam with no fan, weak air flow, and damp walls let it take hold. Lowering the moisture in the air is the first step to stop it.', sources: ['Bathrooms with no fan', 'Kitchens', 'Laundry rooms', 'Closets on outside walls', 'Attics'] },
      { key: 'grey', number: 'Hidden Damp', risk: 'Often Hidden', name: 'Basements & Crawl Spaces', desc: 'Ground water, poor drainage, and cool surfaces keep basements and crawl spaces damp. Mold grows on framing and insulation where you rarely look. A musty smell is often the first clue something is wrong.', sources: ['Basement walls', 'Crawl space framing', 'Sub-floor insulation', 'Around foundation cracks', 'Near sump pumps'] },
      { key: 'black', number: 'Water Damage', risk: 'Most Urgent', name: 'Leaks & Past Floods', desc: 'Mold can start within 24 to 48 hours of a leak or flood. Slow drips behind walls, roof leaks, and water that was never fully dried often grow mold out of sight. Fast, proper drying stops it before it spreads.', sources: ['Behind walls', 'Under sinks', 'Around windows', 'Ceilings under roof leaks', 'Old water-damaged spots'] }
    ] },
    differentiators: { title: 'Why Real Mold Remediation Beats a Quick Spray', sub: 'Spraying bleach on mold hides the stain but leaves the roots and the moisture behind, so it grows back. Proper remediation seals off the area, scrubs the air, removes the moldy material, and fixes the leak. Carolina Pro Restoration does it the right way, the first time.', rows: [
      { feature: 'Inspection and moisture testing', others: 'no', cpr: 'yes' },
      { feature: 'Containment with sheeting and negative air', others: 'no', cpr: 'yes' },
      { feature: 'HEPA air scrubbing to clean the air', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'Safe removal of moldy materials', others: 'sometimes', cpr: 'yes' },
      { feature: 'Antimicrobial treatment after cleanup', others: 'sometimes', cpr: 'yes' },
      { feature: 'Fixes the moisture source so it stays gone', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Free Mold Inspection — Know What You\'re Dealing With', desc: 'You can\'t fix mold you can\'t see. We start with a free inspection to find every spot of growth, trace where the moisture is coming from, and tell you exactly what it will take to make your home healthy again. We explain it in plain language, with no pressure.', points: ['We check the spots mold loves: baths, basements, crawl spaces and attics', 'Moisture meters find hidden damp behind walls and floors', 'We find the leak or humidity that\'s feeding the mold', 'A clear plan and honest pricing before any work starts', 'Financing available, so a healthier home fits your budget'] },
    faqTitle: 'Understanding Mold Removal', faqSub: 'Plain answers to the questions homeowners ask most about mold, your health, and proper remediation.', faqCtaLabel: 'Have a question we did not cover? Call for a free mold inspection.',
    faq: [
      { q: 'Is mold in my home bad for my health?', a: 'It can be. Mold spores in the air can trigger allergies, asthma attacks, coughing, a stuffy nose, and itchy eyes. People with asthma, babies, older adults, and anyone with a weak immune system tend to react the most. Some molds also make irritants that bother the skin and lungs. If your symptoms ease when you leave the house and come back when you return, mold is a likely cause.' },
      { q: 'Where does mold usually grow in a house?', a: 'Mold likes dark, damp, low-airflow spots. The most common places are bathrooms, basements, crawl spaces, attics, and behind walls near a leak. It also shows up under sinks, around windows, and on ceilings below a roof leak. Anywhere moisture sits, mold can start in 24 to 48 hours. If you have a damp <a href="/basement-flooding">basement</a> or a humid <a href="/crawlspace">crawl space</a>, those are the first spots we check.' },
      { q: 'Why will bleach not fix my mold problem?', a: 'Bleach can wipe color off the surface, so the mold looks gone. But on porous things like drywall and wood, the roots stay deep inside and grow back. Bleach is mostly water, and that water can even feed the mold. It also does nothing about the spores already in your air or the moisture causing the problem. Real remediation removes the contaminated material, cleans the air, and fixes the source so the mold does not return.' },
      { q: 'What does the mold remediation process look like?', a: 'First we inspect and, when needed, test to find the mold and the moisture feeding it. Then we seal off the work area with plastic sheeting and set up negative air so spores cannot spread to clean rooms. We run HEPA air scrubbers, safely remove the materials we cannot save, and treat surfaces with an antimicrobial. Last, we fix the moisture source and dry everything out. Our crews follow IICRC remediation standards on every job.' },
      { q: 'Why do you have to fix the moisture source?', a: 'Mold cannot grow without water. If we clean the mold but leave a leak, high humidity, or a damp crawl space, it will come back. That is why we trace the cause first. It might be a plumbing leak, a roof leak, poor drainage, or too much humidity. Sometimes the fix is <a href="/waterproofing">waterproofing</a> or better air flow. Solving the moisture is the only way to keep the mold gone for good.' },
      { q: 'How do you keep mold from spreading during the work?', a: 'Containment. Before we touch the mold, we seal the area with plastic sheeting and run negative air machines that pull air out through a HEPA filter. That keeps spores from drifting into clean parts of your home while we work. We also wear protective gear and bag contaminated material before carrying it out. These steps protect your family\'s air the whole time we are on site.' },
      { q: 'How do you spot mold on walls, and who do you call?', a: 'Look for dark patches or spots, a musty smell, and stains near a leak, under a window, or on a ceiling below the roof. Call a mold remediation company, not just a painter, because the moisture behind the wall has to be found and fixed or the mold comes back. Our inspection is free.' },
      { q: 'How fast should I act if I see or smell mold?', a: 'Soon. Mold is not a storm-style emergency, but it does grow and spread the longer it sits, and so does the health risk. A musty smell or a small dark patch is your cue to call. We start with a free inspection to find how far it has spread. Acting early usually means less material to remove, a faster job, and a lower cost. If the mold came from a recent <a href="/water-damage-restoration">water leak</a>, drying it fast also limits new growth.' },
      { q: 'Can I just stay in my home during mold removal?', a: 'Usually, yes. Because we seal off the work area and run HEPA air scrubbers, most families can stay home during the job. For larger jobs or for people with asthma or other health concerns, we may suggest staying out of the affected rooms until the air is clear. We will walk you through what to expect during your inspection so you can plan around it.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Water Damage Restoration', text: 'Most mold starts with water. We fix the water problem, too.', href: '/water-damage-restoration' },
      { title: 'Basement Flooding', text: 'Flooded basements are a top mold source. We clean and dry them.', href: '/basement-flooding' },
      { title: 'Crawl Space Encapsulation', text: 'Seal a damp crawl space so mold cannot return.', href: '/crawlspace' },
      { title: 'Air Duct Cleaning', text: 'Clear mold and spores out of your HVAC ducts and air.', href: '/duct-cleaning' },
      { title: 'Mold Inspection in Fort Mill', text: 'Find the mold and the moisture behind it before anything gets torn out.', href: '/mold-inspection-fort-mill-sc' }
    ] },
    townLinks: [
      { title: 'Mold Removal in Rock Hill, SC', text: 'York County clay, damp crawl spaces, and boom-era plumbing failures.', href: '/mold-removal-rock-hill-sc' },
      { title: 'Mold Removal in Fort Mill, SC', text: 'Black mold under the house and Dura-PEX leaks behind the wall. We are based here.', href: '/mold-removal-fort-mill-sc' },
      { title: 'Mold Removal in Tega Cay, SC', text: 'Lake Wylie humidity, a high water table, and crawl spaces that never dry.', href: '/mold-removal-tega-cay-sc' },
      { title: 'Mold Removal in Indian Land, SC', text: 'Newer builds, tight envelopes, and HVAC condensation you cannot see.', href: '/mold-removal-indian-land-sc' },
      { title: 'Mold Removal in Pineville, NC', text: 'Creek flooding, 1970s crawl space homes, and Highway 51 townhomes.', href: '/mold-removal-pineville-nc' },
      { title: 'Mold Removal in Lancaster, SC', text: 'Cane Creek crawl spaces, clay-soil new builds, and galvanized pipes near downtown.', href: '/mold-removal-lancaster-sc' }
    ],
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From mold inspections to safe removal and cleaner air, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Worried About Mold? Get a Professional Inspection.', contactHeading: 'Get Mold Removal Help', contactDesc: 'Worried about mold in your home? The sooner you act, the better. Call or text us, or send the details and we\'ll get right back to you with next steps.',
    areaTitle: 'We Serve the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with IICRC-certified mold crews across York County and the south Charlotte area. Pick your city below for local details.', areaInfoHeading: 'Mold Inspections and Remediation Nearby', areaInfoBlurb: 'We cover most of York County and south Charlotte for mold testing, removal, and moisture repair.',
  },
  "duct-cleaning": {
    hero: { emergencyTag: 'Cleaner, Healthier Indoor Air', subtitle: 'Dusty vents, a musty smell, or allergy flare-ups? We clean out the dust, pollen, pet dander, and mold hiding in your ducts. You get better airflow, a more efficient HVAC system, and fresher air in every room. Free inspection and a clear quote before any work starts.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'NADCA-Standard Equipment', 'Locally Owned & Operated'], secondaryCta: 'Request a Free Inspection' },
    timeline: { title: 'How Dirty Air Ducts Build Up Over Time', sub: 'Dust in your ducts doesn\'t show up overnight. It builds slowly, year after year, until your air and your HVAC system both pay the price.', ctaLabel: 'Not sure when your ducts were last cleaned? Get a free inspection and quote.', cards: [
      { badge: 'First Few Months', title: 'Dust Starts to Settle', text: 'Every time the system runs, it pulls in dust, pet dander, and pollen. A thin layer settles inside the ducts where you can\'t see it.' },
      { badge: '1 – 3 Years', title: 'Buildup Gets Thick', text: 'The layer turns into a heavy coat of grime. Dirty vents blow more dust into each room, and allergy and asthma flare-ups get worse.' },
      { badge: '3+ Years', title: 'Airflow and Air Quality Drop', text: 'Clogged ducts make the system work harder, so energy bills climb. Damp spots can grow mold, which leaves a musty smell in your home.' },
      { badge: 'Our Cleaning', title: 'We Clear It Out', text: 'We loosen the buildup and pull it out with a powerful HEPA vacuum. Then we sanitize the ducts so your air is cleaner and your system breathes easy again.', resolve: true }
    ] },
    signs: { title: 'Signs You Need Duct Cleaning', sub: 'Dust, dander, and mold build up in ducts over time. If you notice any of these, your air ducts are due for a cleaning.', note: 'Not sure if your ducts need cleaning? The inspection is free. We\'ll show you what\'s inside.', signs: ['Dust on vents soon after cleaning', 'A musty or stale smell when the air runs', 'Allergy or asthma flare-ups indoors', 'Ducts have never been cleaned', 'Visible dust blowing from the vents', 'Mold or mildew near vents or coils', 'Weak airflow from some rooms', 'Heavy pet hair and dander in the home', 'Recent remodel or construction dust', 'After water damage or a leak', 'Rooms feel stuffy or hard to cool', 'Rising energy bills from a strained system'] },
    scenarios: { title: 'Signs It\'s Time to Clean Your Ducts', sub: 'Dirty ducts push dust and allergens through every room. Here are the common reasons our neighbors call us for a free duct inspection.', ctaLabel: 'Ready for cleaner, healthier air? Get your free duct inspection today.', scenarios: [
      { icon: 'wind', title: 'Dusty Vents & Quick Buildup', text: 'If dust settles on your furniture days after you clean, your ducts may be the source. We use NADCA-standard tools and HEPA vacuums to pull out the dust and dander so your air stays cleaner longer.', linkLabel: 'Get a free quote', href: '/contact-us' },
      { icon: 'wind', title: 'Allergy & Asthma Flare-Ups', text: 'Pollen, pet dander, and fine dust collect in your ducts and blow back into the air you breathe. A deep cleaning clears out these triggers and helps everyone in the home breathe easier.', linkLabel: 'Get a free quote', href: '/contact-us' },
      { icon: 'mold', title: 'Musty Smell or Mold in Ducts', text: 'A musty smell when the air runs often points to mold or mildew inside the system. We clean and sanitize the ducts to clear the odor. If mold has spread further, our team can handle that too.', linkLabel: 'See our mold removal service', href: '/mold-removal' },
      { icon: 'droplet', title: 'After Renovation or Construction', text: 'Drywall dust and sawdust drift into your ducts during any remodel. That grit keeps circulating for months. We remove the leftover construction debris so your new space starts with fresh, clean air.', linkLabel: 'Get a free quote', href: '/contact-us' },
      { icon: 'droplet', title: 'After Water Damage in the Home', text: 'Moisture from a leak or flood can reach your ductwork and feed mold growth. Cleaning and drying the system stops that. Need the leak fixed first? Ask about our water damage restoration help.', linkLabel: 'See water damage restoration', href: '/water-damage-restoration' },
      { icon: 'droplet', title: 'Never Cleaned or New Home', text: 'If your ducts have never been cleaned, years of dust, dander, and debris are likely trapped inside. Just moved in? You don\'t know what built up before you. A first cleaning gives you a fresh, healthy start.', linkLabel: 'Get a free quote', href: '/contact-us' }
    ] },
    process: { title: 'How Professional Air Duct Cleaning Works', sub: 'Every job follows the same steps. Here\'s what our crew does at each stage, using NADCA-standard equipment.', ctaLabel: 'Cleaner air, better airflow, and a free inspection to start. Get a free quote today.', steps: [
      { title: 'Inspect Your Whole System', text: 'First, we look inside your ducts with a camera. We check the vents, the return, and the blower for dust, pet dander, and mold. This shows us how dirty the system is and lets us plan the cleanest path before we start.' },
      { title: 'Access and Seal the System', text: 'We open the right access points and seal off your vents so dust has nowhere to escape. This keeps the dirt inside the ductwork instead of blowing back into your rooms, so your home stays clean while we work.' },
      { title: 'Agitate the Dust Loose', text: 'We use brushes and air whips to knock built-up dust and debris off the duct walls. This loosens the dirt that has packed in over the years so it can be pulled out instead of left behind to settle again.' },
      { title: 'Pull It Out With HEPA Vacuum', text: 'A powerful HEPA vacuum draws all the loosened dust, dander, and debris out of your ducts. The HEPA filter traps the fine particles for good, so they don\'t end up back in the air you breathe.' },
      { title: 'Sanitize and Verify', text: 'We apply a safe sanitizer to cut down on mold and odors, then check the system with a camera again. We make sure every line is clean and airflow is restored before we close up.' }
    ] },
    categories: { title: 'What Builds Up in Your Air Ducts', sub: 'Over time, all kinds of buildup hide inside your ductwork. Here are the most common things we find and why they hurt your air, your airflow, and your energy bills.', note: 'Not sure what\'s in your ducts? Dusty vents, a musty smell, allergy flare-ups, or ducts that have never been cleaned are all clear signs. We offer a free inspection and use NADCA-standard equipment to show you exactly what we find. No pressure.', categories: [
      { key: 'clean', number: 'Dust & Dander', risk: 'Common', name: 'Dust, Dander & Allergens', desc: 'Every home builds up dust, pet hair, and pollen in its ducts. The blower spreads it through every room each time the system runs. Regular cleaning cuts the dust on your shelves and helps people who have allergies or asthma breathe easier.', sources: ['Everyday household dust', 'Pet hair and dander', 'Pollen and outdoor air', 'Skin cells and fibers', 'Dirty or old air filters'] },
      { key: 'grey', number: 'Mold & Moisture', risk: 'Often Hidden', name: 'Mold & Musty Smells', desc: 'Damp ducts are a perfect home for mold. You may notice a musty smell when the air kicks on, or you may not see it at all. Mold spreads spores into the air you breathe. If you find a lot of mold, ask about our mold removal service.', sources: ['Humidity and condensation', 'Past water damage', 'Leaky or sweating ducts', 'Poor airflow', 'Standing water in the system'] },
      { key: 'black', number: 'Debris & Buildup', risk: 'Most Urgent', name: 'Debris & Heavy Buildup', desc: 'Thick buildup clogs your ducts and chokes your airflow. Your system works harder, runs longer, and costs more to run. Heavy debris can even be a fire risk. This is the kind of buildup that needs a deep, NADCA-standard cleaning right away.', sources: ['Remodeling or drywall dust', 'Insects or rodents', 'Loose insulation', 'Years with no cleaning', 'Construction debris'] }
    ] },
    differentiators: { title: 'What Sets Our Air Duct Cleaning Apart', sub: 'Many companies run a "blow-and-go" special. They stick a shop vac on one vent, dust a few covers, and leave most of the system dirty. Carolina Pro Restoration cleans the whole system the NADCA way, with powerful HEPA equipment and a quality check before we go.', rows: [
      { feature: 'Free up-front inspection & quote', others: 'no', cpr: 'yes' },
      { feature: 'Whole system cleaned, not one vent', others: 'no', cpr: 'yes' },
      { feature: 'NADCA-standard equipment & methods', others: 'no', cpr: 'yes' },
      { feature: 'HEPA vacuum captures the dust', others: 'sometimes', cpr: 'yes' },
      { feature: 'Agitate ducts to loosen buildup', others: 'no', cpr: 'yes' },
      { feature: 'Before-and-after photos of your ducts', others: 'no', cpr: 'yes' },
      { feature: 'Licensed & insured, locally owned', others: 'sometimes', cpr: 'yes' },
      { feature: 'Satisfaction checked before we leave', others: 'no', cpr: 'yes' }
    ] },
    insurance: { title: 'Cleaner Air, Done Right', desc: 'A cheap special looks like a deal until you see how little gets cleaned. We do it the right way the first time: the full system, the right tools, and proof of the work. You breathe cleaner air, your system runs better, and you do not pay to have it done again.', points: ['Free inspection and an honest, up-front quote', 'Every supply and return line cleaned, not just one vent', 'HEPA vacuums trap dust, dander and debris', 'Dust, allergens and mold pulled out for cleaner air', 'Before-and-after photos so you see the difference'] },
    faqTitle: 'Understanding Air Duct Cleaning', faqSub: 'Plain answers to the questions homeowners ask most about cleaner air, dust, airflow, and what duct cleaning involves.', faqCtaLabel: 'Have a question we did not cover? Call us for a free quote.',
    faq: [
      { q: 'How do I know if my air ducts need cleaning?', a: 'Watch for a few common signs. You dust your home but it comes back fast. The vents look gray or have visible buildup. The air smells musty when the system runs. Your allergies or asthma flare up more indoors. Or you have never had the ducts cleaned. If any of these sound familiar, a quick look will tell you what is going on. We offer a free inspection so you can see inside your ducts before you spend a dime.' },
      { q: 'How often should air ducts be cleaned?', a: 'For most homes, every three to five years is a good rule. You may want it sooner if you have pets, smokers, or family members with allergies. You should also clean the ducts after a renovation, after <a href="/water-damage-restoration">water damage</a>, or after <a href="/mold-removal">mold removal</a>, since those jobs push dust and spores into the system. A new home that was recently built often needs a first cleaning too, because construction debris hides in the ducts.' },
      { q: 'What does air duct cleaning remove?', a: 'We pull out the buildup that hides in your duct system: dust, dirt, pet dander, pollen, dead skin, and other allergens. We also catch debris left from building or remodeling. If mold has started to grow from past moisture, we treat it as part of the job. The result is cleaner air coming out of every vent and less dust settling around your home.' },
      { q: 'What equipment do you use to clean the ducts?', a: 'We use NADCA-standard tools, not a shop vac. That means a powerful HEPA vacuum that traps fine dust instead of blowing it back into your home, plus brushes and air whips that scrub the buildup off the duct walls. We seal the system so the loosened debris has only one place to go: into our vacuum. It is commercial-grade gear made for this exact job.' },
      { q: 'Will duct cleaning help my allergies or the air I breathe?', a: 'It can make a real difference. When ducts are full of dust, dander, and pollen, your system blows those particles into every room each time it runs. Clearing them out means fewer allergens floating in the air. Many homeowners tell us their allergy symptoms ease up and the home smells fresher after a cleaning. It is one of the easiest ways to improve your indoor air.' },
      { q: 'Can clean ducts lower my energy bills?', a: 'Often, yes. When dust and buildup coat the inside of your ducts, your heating and cooling system has to work harder to push air through. That wastes energy and wears out the equipment faster. Clean ducts let air move freely, so your system runs more efficiently. Better airflow can also help your home heat and cool more evenly from room to room.' },
      { q: 'Is professional cleaning worth it over a cheap "blow-and-go"?', a: 'It is. Cheap deals often send one person with a small vacuum who blows air around for twenty minutes and leaves. That stirs up dust without removing it. We follow NADCA-style steps: inspect, seal, agitate the buildup, capture it with a HEPA vacuum, sanitize, and verify the work. We are locally owned, licensed, and insured, and we stand behind the result. You get cleaner air done right, not a quick rinse.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Mold Removal', text: 'If there is mold in the home, we find and remove it at the source.', href: '/mold-removal' },
      { title: 'Water Damage Restoration', text: 'Water damage can hurt air quality, too. We handle the cleanup.', href: '/water-damage-restoration' },
      { title: 'Crawl Space Encapsulation', text: 'A damp crawl space sends musty air through the whole house.', href: '/crawlspace' }
    ] },
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From cleaner air duct work to whole-home restoration, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Ready for Cleaner Air? Get Your Free Quote Today.', contactHeading: 'Get a Free Air Duct Quote', contactDesc: 'Ready for cleaner, fresher air at home? Call or text for a free quote, or send us the details and we\'ll get right back to you.',
    areaTitle: 'We Serve the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, we clean air ducts for homes across York County and the south Charlotte area. Pick your city below for local details.', areaInfoHeading: 'Cleaner Air Across the Region', areaInfoBlurb: 'We bring NADCA-standard equipment to homes throughout York County and south Charlotte. Locally owned, licensed, and insured.',
  },
  "crawlspace": {
    hero: { emergencyTag: 'Free Crawl Space Inspection · Financing Available', subtitle: 'Wet, musty crawl space under your home? We seal it up for good. Our crew removes standing water, installs a heavy vapor barrier, adds a dehumidifier, and treats mold and wood rot. You get a drier home, cleaner air, and lower energy bills.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'BBB Accredited Business'], secondaryCta: 'Request a Free Inspection' },
    timeline: { title: 'How a Damp Crawl Space Hurts Your Home Over Time', sub: 'A wet crawl space doesn\'t stay down there. Moisture creeps up through your home, and small problems grow into big ones. Here\'s how it builds.', ctaLabel: 'The sooner you seal it, the more you save on repairs and energy. Get your free crawl space inspection today.', cards: [
      { badge: 'It Starts', title: 'Moisture Moves In', text: 'Bare dirt and open vents let damp air and groundwater into the crawl space. Humidity climbs, and standing water can pool after every hard rain.' },
      { badge: 'Weeks & Months', title: 'Wood and Air Suffer', text: 'Damp wood swells and starts to rot. Mold spreads on joists and subfloor. Musty air rises into your living space, so the rooms upstairs smell stale.' },
      { badge: 'Over The Years', title: 'The Home Pays For It', text: 'Soft, rotting joists let floors sag and bounce. Bills go up as your HVAC fights the damp air. Pests and termites move into the wet, hidden space.' },
      { badge: 'The Fix', title: 'We Seal It For Good', text: 'We remove standing water, treat mold and rot, and fix drainage. Then we line the space with a vapor barrier and add a dehumidifier to keep it dry and healthy for years.', resolve: true }
    ] },
    signs: { title: 'Signs Your Crawl Space Needs Help', sub: 'A damp crawl space affects your whole home, from the air you breathe to the floors you walk on. If you notice any of these, it\'s time for a closer look.', note: 'Not sure how bad it is? The crawl space inspection is free, and we\'ll check every corner.', signs: ['Musty or damp smell upstairs', 'Standing water under the house', 'Soft, springy, or sagging floors', 'Mold or mildew on wood beams', 'High humidity all year round', 'Rotting or soft wood framing', 'Cold, drafty floors in winter', 'Higher heating and cooling bills', 'Bugs, rodents, or other pests', 'Condensation on pipes or ducts', 'Sagging or torn old vapor barrier', 'Worse allergies or stuffy air'] },
    scenarios: { title: 'Common Crawl Space Problems We Fix', sub: 'A damp, open crawl space hurts your whole home: the air you breathe, your floors, and your power bill. Here are the problems we see most, and the lasting fix for each one.', ctaLabel: 'See any of these signs? A free crawl space inspection shows you exactly what is going on.', scenarios: [
      { icon: 'droplet', title: 'Standing Water Under the House', text: 'Pooling water sits on the dirt and never fully dries. It feeds mold, rusts metal, and rots wood over time. We remove the water, fix the drainage, and add a sump pump so it stays dry for good.', linkLabel: 'Learn about water removal', href: '/basement-flooding' },
      { icon: 'wind', title: 'High Humidity & Damp Air', text: 'Bare dirt and vents let moisture soak the space all year. That damp air drifts up into your home and makes it muggy. We seal it with a vapor barrier and add a dehumidifier to keep the air dry.', linkLabel: 'Get a free inspection', href: '/contact-us' },
      { icon: 'mold', title: 'Mold & Wood Rot', text: 'Mold loves a damp crawl space. Left alone, it spreads to joists and subfloors and weakens the wood. We treat the mold, dry the space, and seal it so it does not come back.', linkLabel: 'See our mold removal', href: '/mold-removal' },
      { icon: 'mold', title: 'Musty Smell Upstairs', text: 'That stale, earthy odor in your home often starts below your feet. Most of your downstairs air comes up from the crawl space. We seal and dry it so the air upstairs smells fresh and clean.', linkLabel: 'Book your inspection', href: '/contact-us' },
      { icon: 'droplet', title: 'Sagging or Bouncy Floors', text: 'When joists soak up moisture they soften and bend. Then your floors feel springy or start to dip. We dry the wood and add support posts to lift and steady the floors above.', linkLabel: 'Get a free quote', href: '/contact-us' },
      { icon: 'bug', title: 'Pests & Critters', text: 'Mice, bugs, and other pests love a dark, damp crawl space. A sealed space gives them nowhere to hide and nothing to chew. We close the gaps and lay a clean vapor barrier to keep them out.', linkLabel: 'Pair it with waterproofing', href: '/waterproofing' }
    ] },
    process: { title: 'How Crawl Space Encapsulation Works', sub: 'Every job follows the same steps. Here\'s what our crew does at each stage, and why it leads to a drier, healthier home for years to come.', ctaLabel: 'Free inspection. Financing available. Built to last. SC licensed and fully insured.', steps: [
      { title: 'Free Crawl Space Inspection', text: 'We start with a free, no-pressure inspection. We check for standing water, high humidity, mold, wood rot, and sagging floors. Then we map the problems and explain what we found in plain English.' },
      { title: 'Clean Out and Dry the Space', text: 'Before any barrier goes down, we clear out debris, old insulation, and any standing water. We treat mold and rot so it doesn\'t spread. A clean, dry base is what makes a lasting seal possible.' },
      { title: 'Fix Drainage and Standing Water', text: 'If water keeps coming in, we fix that first. We install drains or a sump pump and grade the ground so water flows away, not under your home. This stops the wet cycle at the source.' },
      { title: 'Seal With a Heavy Vapor Barrier', text: 'We line the floor and walls with a thick, durable vapor barrier. The seams are overlapped and sealed tight. This locks out ground moisture so it can\'t rise into your floors, air, and wood framing.' },
      { title: 'Add a Dehumidifier and Verify', text: 'We set a crawl space dehumidifier to hold humidity at a safe level year-round. Then we recheck the readings to confirm the space is dry. The result is cleaner air upstairs, lower energy bills, and a home built to last.' }
    ] },
    categories: { title: 'Common Crawl Space Problems We Fix', sub: 'Most crawl space trouble starts with too much moisture. Left alone, it spreads from the ground up into your floors, your air, and your wallet. Here are the issues we see most.', note: 'Why this matters: These problems feed off each other: water leads to humidity, humidity leads to mold and rot, and rot leads to sagging floors. Full encapsulation and a dehumidifier stop the cycle at the source, so your home stays drier, healthier, and more comfortable for years. Ask about our free crawl space inspection .', categories: [
      { key: 'clean', number: 'Water & Damp', risk: 'Common', name: 'Standing Water & Damp Soil', desc: 'Rain, bad drainage, and a leaky vapor barrier let water pool under your home. Wet soil keeps the whole crawl space humid. We pump out the water, fix the drainage, and seal the floor so it stays dry.', sources: ['Poor outside grading', 'Clogged or missing drains', 'Torn vapor barrier', 'Heavy rain', 'High water table'] },
      { key: 'grey', number: 'Humid Air', risk: 'Often Hidden', name: 'High Humidity, Mold & Wood Rot', desc: 'Damp, warm air feeds mold and slowly rots wood beams. You may smell a musty odor in the rooms above before you ever see it. We treat mold, dry the space, and add a dehumidifier to keep moisture in check.', sources: ['Trapped humid air', 'Open foundation vents', 'No vapor barrier', 'Mold on framing', 'Musty smell upstairs'] },
      { key: 'black', number: 'Floors & Pests', risk: 'Most Urgent', name: 'Sagging Floors & Pests', desc: 'When beams stay wet and rot, your floors can sag, bounce, or feel uneven. Damp crawl spaces also draw in bugs and rodents. We support weak floors, seal the space tight, and shut pests out for good.', sources: ['Rotted floor joists', 'Weak support posts', 'Bouncy or uneven floors', 'Rodents and insects', 'Years of moisture'] }
    ] },
    differentiators: { title: 'Full Encapsulation vs. a Band-Aid Fix', sub: 'Some crews lay down a thin plastic sheet, call it a vapor barrier, and leave. The moisture, mold, and musty air come right back. Carolina Pro Restoration seals the whole crawl space, controls the humidity, and fixes the root cause so it lasts.', rows: [
      { feature: 'Remove standing water and debris', others: 'yes', cpr: 'yes' },
      { feature: 'Treat existing mold and wood rot', others: 'sometimes', cpr: 'yes' },
      { feature: 'Heavy-duty sealed vapor barrier on floor and walls', others: 'no', cpr: 'yes' },
      { feature: 'Dehumidifier sized for your crawl space', others: 'no', cpr: 'yes' },
      { feature: 'Fix drainage and water entry points', others: 'sometimes', cpr: 'yes' },
      { feature: 'Support and reinforce sagging floors', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified, trained technicians', others: 'sometimes', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'Built to Last — With Financing to Fit Your Budget', desc: 'A dry, sealed crawl space protects your home for years. It cuts the musty smell upstairs, lowers humidity, and can trim your energy bills. We start with a free inspection, give you a clear written quote, and offer financing so you can move forward without paying it all up front.', points: ['Free crawl space inspection and honest written quote', 'Financing available to spread out the cost', 'Cleaner, drier air in the rooms above', 'BBB accredited, SC licensed and fully insured', 'One crew handles the whole job from start to finish'] },
    faqTitle: 'Understanding Crawl Space Encapsulation', faqSub: 'Plain answers to the questions homeowners ask most about sealing, drying, and protecting a crawl space.', faqCtaLabel: 'Have a question we did not cover? Call us for a free crawl space inspection.',
    faq: [
      { q: 'What is crawl space encapsulation?', a: 'Encapsulation means we seal off your crawl space from outside air and ground moisture. We line the floor and walls with a heavy plastic vapor barrier, seal the seams, and close the vents. Then we add a dehumidifier to keep the air dry. The result is a clean, dry space that protects the wood, the air, and the floors above it. Think of it like wrapping your crawl space in a sealed liner.' },
      { q: 'Who do you call for water in your crawl space?', a: 'Call a water damage restoration company first, and a plumber too if a pipe is still leaking. Standing water under the house has to be pumped out and the space dried before mold and wood rot set in. We remove the water, dry the crawl space, and can seal it so it stays dry. The inspection is free.' },
      { q: 'Do you need crawl space encapsulation?', a: 'You likely do if you see the signs of a damp crawl space: standing water, a musty smell upstairs, soft or sagging floors, or mold on the wood. If your crawl space stays dry, you may not need it. Our crawl space inspection is free, and we will tell you straight.' },
      { q: 'How do I know if my crawl space has a moisture problem?', a: 'Look for warning signs you can spot from inside the home. Musty smells, damp air, and floors that feel cold or bouncy are common clues. In the crawl space itself you may see standing water, wet insulation hanging down, rusty pipes, or dark mold on the wood. More pests like spiders and bugs can also point to high moisture. If you notice any of these, it is worth a free inspection.' },
      { q: 'What is a vapor barrier and why does it matter?', a: 'A vapor barrier is a thick plastic sheet that covers the dirt floor and walls of your crawl space. Bare soil lets ground moisture rise up into the air, the wood, and the insulation all day long. The barrier blocks that moisture before it can cause rot or mold. A thin builder-grade sheet is not enough. We use a heavy, tough liner and seal every seam so water vapor cannot sneak through.' },
      { q: 'Do I really need a dehumidifier down there?', a: 'In most cases, yes. Sealing the space stops new moisture from coming in, but a dehumidifier keeps the air dry over time. It holds humidity at a safe level so mold and wood rot cannot start again. We size the unit to your crawl space and set it to run on its own. It is a key part of a fix that lasts.' },
      { q: 'Will encapsulation help with the musty smell in my house?', a: 'Yes. Up to half of the air you breathe upstairs first rises from the crawl space. If that air is damp and full of mold spores, it carries the musty smell right into your living space. By sealing and drying the crawl space, we clean up the air at its source. Most homeowners notice fresher air and less of that damp basement smell within a few weeks.' },
      { q: 'Can you fix mold and wood rot under my home?', a: 'Yes. Long-term moisture is what feeds mold and rot, so we treat both as part of the job. We remove standing water, clean and treat moldy wood, and check the beams and joists for damage. If a support has rotted or the floor sags, we can add new support to firm it up. Then we seal and dry the space so the problem does not come back. For a deeper mold issue, see our <a href="/mold-removal">mold removal</a> page.' },
      { q: 'How is this different from a quick crawl space cleanup?', a: 'A quick cleanup pumps out the water and maybe lays a thin sheet of plastic. It looks better for a while, but the moisture comes right back because nothing changed. Full encapsulation fixes the cause: we seal the space, control the humidity, and fix drainage so water stays out for good. It costs more up front but saves you from repeat repairs. If outside water keeps getting in, our <a href="/waterproofing">waterproofing</a> work can help too.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Waterproofing', text: 'Keep water out of your basement and foundation, too.', href: '/waterproofing' },
      { title: 'Basement Flooding', text: 'Standing water below? We pump it out and dry it.', href: '/basement-flooding' },
      { title: 'Mold Removal', text: 'Damp crawl spaces breed mold. We remove it and seal the space.', href: '/mold-removal' },
      { title: 'Water Damage Restoration', text: 'A bigger water problem in the home? We restore it end to end.', href: '/water-damage-restoration' }
    ] },
    reviewsTitle: 'Trusted by Homeowners and Property Managers', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From crawl space cleanups to full encapsulation, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Ready to Fix Your Crawl Space? Get a Free Inspection.', contactHeading: 'Get a Free Crawl Space Inspection', contactDesc: 'A dry, sealed crawl space means cleaner air and a healthier home. Call us or send the details, and we\'ll set up a free look under your house.',
    areaTitle: 'We Serve the Charlotte Metro and Carolinas', areaSub: 'Based in Fort Mill, SC, with crews across York County and the south Charlotte area. Pick your city below for local details.', areaInfoHeading: 'Local Crawl Space Pros You Can Trust', areaInfoBlurb: 'We are BBB accredited, SC licensed and fully insured. Ask about free inspections and financing.',
  },
  "waterproofing": {
    hero: { emergencyTag: 'Basement · Crawlspace · Foundation Waterproofing', subtitle: 'Wet basement? Damp crawl space? Water coming in every time it rains? We find where it gets in and stop it for good. Interior drains, sump pumps, crawl space sealing, and outside foundation sealing, all done by one licensed, BBB-accredited crew.', trustSignals: ['40+ 5-Star Google Reviews', 'SC Licensed & Fully Insured', 'IICRC Certified Technicians', 'BBB Accredited'], secondaryCta: 'Request Free Inspection' },
    timeline: { title: 'What Untreated Water Intrusion Does to Your Home', sub: 'A damp basement or crawl space only gets worse with time. Here is what happens under your home when water keeps getting in.', ctaLabel: 'The longer water sits, the more it costs to fix. Get a free inspection before it gets worse.', cards: [
      { badge: 'Every Rainfall', title: 'Water Finds a Way In', text: 'Water in the ground pushes through cracks and block faster than it can dry. Puddles form, the walls turn dark, and the air under your home gets damp.' },
      { badge: 'Weeks to Months', title: 'Moisture Spreads', text: 'Damp soaks into the wood, subfloor, and insulation. The wood swells, white stains show up on the walls, and a musty smell drifts upstairs.' },
      { badge: 'Months to Years', title: 'Damage Turns Structural', text: 'Mold spreads on the wood beams. The floor above starts to sag and feel soft. Cracks get wider. Now you need costly structural repairs, not just waterproofing.' },
      { badge: 'Our Solution', title: 'We Stop It for Good', text: 'We find every spot water gets in, add drains to take the pressure off, send the water to a sump pump, and seal the space. It stays dry for good, not just until the next storm.', resolve: true }
    ] },
    signs: { title: 'Signs You Need Waterproofing', sub: 'If you notice any of these in your basement or crawl space, water is already getting in. The sooner you act, the less it costs to fix.', note: 'Seeing one or more? Catch it early. The inspection is free.', signs: ['Musty or damp smell', 'Water or puddles on the floor', 'Damp spots or stains on walls', 'White chalky residue (efflorescence)', 'Peeling paint or bubbling', 'High indoor humidity', 'Mold or mildew', 'Cupping or buckling floors', 'Cracks in foundation walls', 'Condensation on windows or ducts', 'Sticking doors or windows', 'Standing water in the crawl space'] },
    scenarios: { title: 'Where Is Water Getting In? We Seal All of It.', sub: 'It doesn\'t matter how the water gets in. We find the source, fix it, and waterproof it for good. Here\'s what we fix every week.', ctaLabel: 'Seeing water where it shouldn\'t be? The inspection is always free, so let\'s find the source.', scenarios: [
      { icon: 'droplet', title: 'Wet & Leaking Basements', text: 'Water on the floor after a storm, damp walls, or puddles in the corners all point to one thing: water pushing in. We add interior drains and a sump pump that keep the floor dry for good.', linkLabel: 'Basement flooding help', href: '/basement-flooding' },
      { icon: 'mold', title: 'Damp & Dirt Crawlspaces', text: 'Open crawl spaces pull in ground moisture and damp air. That rots the wood and pushes musty air upstairs. We seal it with a heavy liner, add drainage, and run a dehumidifier.', linkLabel: 'Crawl space encapsulation', href: '/crawlspace' },
      { icon: 'home', title: 'Foundation Cracks & Seepage', text: 'Cracks in concrete and block walls let water push in. We seal them from the inside. When needed, we dig down and waterproof the wall from outside too.', linkLabel: 'Get a free inspection', href: '/contact-us' },
      { icon: 'droplet', title: 'Hydrostatic Pressure & Rising Water', text: 'When groundwater rises, it pushes up through the slab and where the wall meets the floor. Interior drains and a sump pump take that pressure off before water reaches your floor.', linkLabel: 'Get a free inspection', href: '/contact-us' },
      { icon: 'storm', title: 'Poor Drainage & Grading', text: 'Downspouts that dump by the house, ground that slopes the wrong way, and clogged drains send water right to your walls. We fix the drainage so water flows away from your home.', linkLabel: 'Get a free inspection', href: '/contact-us' },
      { icon: 'droplet', title: 'Window Wells & Egress Leaks', text: 'Basement windows and window wells fill with water and leak at the frame. We add well drains, liners, and sealing so they stop letting water in.', linkLabel: 'Get a free inspection', href: '/contact-us' }
    ] },
    process: { title: 'How Professional Waterproofing Works', sub: 'Every job follows the same steps. Here is what our crew does at each stage. A lasting fix always starts with finding the real source.', ctaLabel: 'Every system is built for your home, and the inspection is always free.', steps: [
      { title: 'Full Moisture & Foundation Inspection', text: 'Before we quote a price, we find the source. We check the foundation walls, slab, and crawl space inside, plus the slope and downspouts outside. Moisture meters and FLIR thermal imaging cameras show us exactly where water gets in, even behind finished walls and under insulation. A good fix starts here.' },
      { title: 'Interior Drainage System Installation', text: 'For most wet basements and crawl spaces, we put a drain along the base of the wall. It catches water before it reaches the floor and sends it to one spot. That takes the pressure off your walls.' },
      { title: 'Sump Pump & Battery Backup', text: 'The water flows to a sealed sump pit and gets pumped out, away from the house. We size the pump to your home and add a battery backup, so it keeps working when a storm knocks out the power.' },
      { title: 'Vapor Barrier & Crawlspace Encapsulation', text: 'In crawl spaces, we seal the floor and walls with a heavy liner, add insulation where needed, and run a dehumidifier. The space stays clean and dry, so no more damp air feeds the home above.' },
      { title: 'Exterior Sealing & Final Verification', text: 'When water has to be stopped from outside, we dig down to the base of the wall, fix the cracks, and add a waterproof layer and drain board. Then we test the system and walk the finished work with you.' }
    ] },
    categories: { title: 'There Is More Than One Way to Keep Water Out', sub: 'The right method depends on where the water comes from and how your home is built. Here are the three main systems we install. We often put more than one on the same home.', note: 'Why this matters: Most water problems need more than one system working together: a drain to take the pressure off, a sump pump to remove the water, and sealing to keep it out. We look at the whole picture so you fix it once, not every spring.', categories: [
      { key: 'clean', number: 'Method 1', risk: 'Most Common', name: 'Interior Drainage', desc: 'A drain along the base of the wall catches water and sends it to a sump pump. It is the most reliable, least messy fix for a wet basement. There is no digging, and it works with the water pressure instead of against it.', sources: ['Wet basements', 'Cove-joint seepage', 'High water table', 'Finished-basement protection', 'Block or poured walls'] },
      { key: 'grey', number: 'Method 2', risk: 'Source-Side Fix', name: 'Exterior Waterproofing', desc: 'We dig down to the base of the wall, fix cracks, and add a waterproof layer and drain board on the outside. This stops water before it ever touches the wall. It is the strongest fix for leaking or bowing walls.', sources: ['Active wall leaks', 'Foundation cracks', 'New finished space', 'Bowing or leaning walls', 'Grading problems'] },
      { key: 'black', number: 'Method 3', risk: 'For Homes on Crawlspaces', name: 'Crawlspace Encapsulation', desc: 'We seal the crawl space floor and walls with a heavy liner, add drainage and a sump pump where needed, and run a dehumidifier. The space stays dry. That protects the wood above, clears the musty air, and lowers energy bills.', sources: ['Dirt crawlspaces', 'Musty odors upstairs', 'Rotting joists', 'High energy bills', 'Pest & moisture control'] }
    ] },
    differentiators: { title: 'What Sets a Real Waterproofing Company Apart', sub: 'Plenty of companies will sell you one sump pump or a coat of sealant and call it waterproofing. A real fix means finding the source, taking the pressure off, and standing behind the work. Carolina Pro Restoration installs complete systems and stands behind every one.', rows: [
      { feature: 'Free on-site diagnosis & moisture mapping', others: 'sometimes', cpr: 'yes' },
      { feature: 'Interior drainage installed to the footing', others: 'no', cpr: 'yes' },
      { feature: 'Sump pump with battery backup', others: 'sometimes', cpr: 'yes' },
      { feature: 'Full crawlspace encapsulation', others: 'no', cpr: 'yes' },
      { feature: 'Exterior excavation & membrane', others: 'no', cpr: 'yes' },
      { feature: 'BBB-accredited business', others: 'sometimes', cpr: 'yes' },
      { feature: 'One crew self-performs most trades', others: 'no', cpr: 'yes' },
      { feature: 'IICRC certified and fully insured', others: 'sometimes', cpr: 'yes' },
      { feature: 'Written workmanship guarantee', others: 'sometimes', cpr: 'yes' },
      { feature: 'Locally owned & operated', others: 'sometimes', cpr: 'yes' }
    ] },
    insurance: { title: 'What Every Waterproofing Job Includes', desc: 'Waterproofing is only as good as the company behind it. We find the real source, install a system built to last, and stand behind the work. Here is what every job includes.', points: ['Free on-site inspection with a written scope before any work', 'A system sized for your home\'s water', 'Clean, professional install by our own crew, never subcontracted', 'BBB-accredited, SC licensed and fully insured', 'Backed by a written workmanship guarantee', 'Financing options available on larger projects'] },
    faqTitle: 'Understanding Waterproofing', faqSub: 'Straight answers to the questions homeowners ask most about drainage, encapsulation, cost, and financing.', faqCtaLabel: 'Have a question we did not cover? Call us. We are happy to talk it through.',
    faq: [
      { q: 'How much does basement waterproofing cost?', a: 'It depends on the size of the job, the method, and where the water is getting in. Most projects run from a few hundred dollars for a single crack to the low five figures for a full drainage system or crawl space encapsulation. These are ballparks, not a quote. You get an exact written price after a free inspection, and financing is available.' },
      { q: 'What is the difference between interior and exterior waterproofing?', a: 'Interior waterproofing handles water after it reaches the wall. We put a drain along the inside base of the wall and send the water to a sump pump that takes the pressure off. It is reliable, less messy, and works for most wet basements. Exterior waterproofing stops water before it touches the wall. We dig down to the base and add a waterproof layer and drain board on the outside. It is the strongest fix for leaking or bowing walls, but it costs more. Many homes do best with both.' },
      { q: 'Is crawl space encapsulation worth it?', a: 'For most homes with a dirt or vented crawl space, yes. An open crawl space pulls in ground moisture and damp air. That rots the wood, feeds mold, and pushes musty air upstairs. About half the air you breathe up top comes from below. Our <a href="/crawlspace">crawl space encapsulation</a> seals the floor and walls with a heavy liner, adds drainage and a dehumidifier, and turns it into a clean, dry space. Most homeowners see less humidity, fewer pests, cleaner air, and lower energy bills.' },
      { q: 'Do I really need a sump pump, and does it need a battery backup?', a: 'If you have an interior drain, yes. The drain catches the water and the pump sends it away from your house. We strongly suggest a battery backup too. The heaviest storms often knock out the power, which is exactly when you need the pump most. Without a backup, a storm can flood the basement even with a system in place. We size the pump to your home and add a backup so it keeps running when the power goes out.' },
      { q: 'Will waterproofing stop the mold and musty smell?', a: 'Mold and musty smells come from too much moisture, so the only real fix is removing the water. Waterproofing does that. It drains the water, takes the pressure off, seals the space, and keeps the air dry enough that mold cannot grow. In a crawl space, sealing it and adding a dehumidifier works well on the musty smell that drifts upstairs. If mold is already growing, we handle the <a href="/mold-removal">mold cleanup</a> as part of the job, so you are not sealing a problem in.' },
      { q: 'Does homeowners insurance cover waterproofing?', a: 'Usually not. Most policies cover sudden accidents, like a burst pipe. They treat groundwater, a high water table, and ongoing leaks as upkeep, which is on the homeowner. That is the main difference between waterproofing and <a href="/water-damage-restoration">emergency water damage cleanup</a>. Since insurance rarely pays for it, we give you a clear written price up front and offer financing on larger jobs. And fixing the water now is almost always cheaper than the mold and structural repairs it causes later.' },
      { q: 'How long does a waterproofing job take?', a: 'Most interior drain and sump jobs take one to three days. It depends on how long the wall is and whether we have to cut and re-pour concrete. Crawl space sealing usually takes two to four days, based on the size and how much cleanup is needed first. Digging and sealing from outside takes the longest, and weather can affect it. After the inspection, you get a firm start date with your written price.' },
      { q: 'Do you offer financing for waterproofing projects?', a: 'Yes. Since insurance rarely covers waterproofing, we offer financing on larger jobs. You can fix the problem now and pay over time, instead of letting it get worse. We go over your options during the free inspection, along with a written, itemized price so you know exactly what you are paying for. Carolina Pro Restoration is a BBB-accredited business, licensed in South Carolina and insured for the work we do in both Carolinas.' }
    ],
    related: { title: 'Related Services', sub: 'Other ways the Carolina Pro Restoration team can protect your home.', cards: [
      { title: 'Crawl Space Encapsulation', text: 'Seal and dry out the space under your home.', href: '/crawlspace' },
      { title: 'Basement Flooding', text: 'Already flooding? We clean it up, then keep it dry.', href: '/basement-flooding' },
      { title: 'Mold Removal', text: 'Damp basements grow mold. We remove it and treat the cause.', href: '/mold-removal' },
      { title: 'Water Damage Restoration', text: 'If water already got in, we handle the full restoration.', href: '/water-damage-restoration' }
    ] },
    cost: { title: 'What Waterproofing Costs in the Carolinas', sub: 'Every home is different. Here are typical ranges to help you plan, not a quote. Your exact price comes after a free inspection.', note: 'These are typical ranges, not a quote. Your price depends on the size of the job, how the water gets in, and any mold or rot to clear first. You get a firm, written price after a free inspection. Financing is available.', rows: [
      { name: 'Foundation crack repair', range: '$400–$1,500 per crack' },
      { name: 'Sump pump + battery backup', range: '$1,200–$3,500' },
      { name: 'Interior drainage system (full perimeter)', range: '$4,000–$12,000' },
      { name: 'Crawl space encapsulation', range: '$3,000–$15,000' },
      { name: 'Exterior waterproofing (excavation + membrane)', range: '$8,000 and up' }
    ] },
    reviewsTitle: 'Trusted by Homeowners Across the Carolinas', reviewsSub: 'Rated 4.9 stars across 40+ Google reviews. From wet basements to full crawl space encapsulations, here is what people say about working with Carolina Pro Restoration.',
    finalCta: 'Ready to Keep Your Basement Dry for Good?', contactHeading: 'Request a Free Waterproofing Inspection', contactDesc: 'Ready to stop the water? Request your free, no-pressure inspection, or give us a call. We respond fast.',
    areaTitle: 'We Waterproof Homes Across the Charlotte Metro and Carolinas', areaSub: 'We\'re based in Fort Mill, SC, with crews across York County and south Charlotte. Reach out for a free waterproofing inspection in your area.', areaInfoHeading: 'Serving the Region', areaInfoBlurb: 'Our crews cover most of York County and south Charlotte for basement, crawl space, and foundation waterproofing.',
  },
};
