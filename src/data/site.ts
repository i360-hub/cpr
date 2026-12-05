// Sitewide constants — NAP, phone, GHL form, nav, socials, trust badges.
// Ported verbatim from the live carolinaprorestoration.com chrome.
import { mapEmbed, mapsLink } from "./maps";

export const site = {
  name: "Carolina Pro Restoration",
  legalName: "Carolina Pro Restoration LLC",
  tagline: "24/7 Water Damage Restoration & Full Rebuild",

  phoneDisplay: "(980) 277-3700",
  phoneHref: "tel:9802773700",

  address: {
    // Verbatim from the Google Business Profile address_lines (place
    // ChIJkR37bWkm7CoRu6bfEb_xhZc, re-verified 2026-08-28). This string is the
    // citation-grade NAP: it renders in the footer block and the ServiceArea
    // panel, and it is the PostalAddress.streetAddress in the sitewide JSON-LD.
    // Keep it character-identical to the GBP so Google has nothing to reconcile.
    // Body prose that spells the address out ("3650 Centre Circle, Suite I") is
    // a brand mention, not a citation, and is left reading naturally.
    street: "3650 Centre Cir Ste I",
    city: "Fort Mill",
    state: "SC",
    zip: "29715",
    country: "US",
  },

  // Business geo (Fort Mill HQ, 3650 Centre Cir) — matches the GBP map pin.
  geo: { lat: 35.00547, lng: -80.95758 },

  hours: "24/7 Emergency Response",

  // GoHighLevel contact form — short "get help" embed used across service/city pages.
  ghlFormId: "f3Bpt8cAgwb6yC1EQRDh",
  ghlFormSrc: "https://api.leadconnectorhq.com/widget/form/f3Bpt8cAgwb6yC1EQRDh",
  // Full contact form used on the dedicated /contact-us page.
  ghlContactFormId: "08sM0bOErFcfsOlU9PLq",
  ghlContactFormSrc: "https://api.leadconnectorhq.com/widget/form/08sM0bOErFcfsOlU9PLq",

  email: "info@carolinaprorestoration.com",
  license: "SC License #70177448",

  paymentUrl: "https://square.link/u/UA7OYBRl",

  // Direct Google Business Profile links (from GBP place ChIJkR37bWkm7CoRu6bfEb_xhZc).
  googleReviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJkR37bWkm7CoRu6bfEb_xhZc",
  googleWriteReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJkR37bWkm7CoRu6bfEb_xhZc",

  // Google Maps embed for the Fort Mill HQ (default for ServiceArea). Built via
  // the Maps Embed API (mapEmbed) — the legacy keyless output=embed format was
  // deprecated by Google and no longer frames. The business name + exact
  // address pins the real location.
  mapEmbedSrc: mapEmbed(
    "Carolina Pro Restoration, 3650 Centre Cir Ste I, Fort Mill, SC 29715",
    15,
  ),
  // Plain (keyless) Google Maps link for the HQ — fallback / "view larger map".
  mapLink: mapsLink("Carolina Pro Restoration, 3650 Centre Cir Ste I, Fort Mill, SC 29715"),

  socials: {
    facebook: "https://www.facebook.com/carolinaprorestorationllc/",
    linkedin: "https://www.linkedin.com/company/carolina-pro-restoration-llc/people/",
    // Third-party profiles that already rank on our own brand SERP. Included in
    // sameAs as entity anchors — they help Google keep us distinct from the
    // similarly-named "Carolina Pro Reconstruction" (Gastonia, NC) and
    // "Carolina Restoration Pro" (Concord, NC), both of which currently appear
    // on our brand query.
    yelp: "https://www.yelp.com/biz/carolina-pro-restoration-fort-mill",
    bbb: "https://www.bbb.org/us/sc/fort-mill/profile/water-damage-restoration/carolina-pro-restoration-0473-92036064",
  },

  // Structured-data facts — sourced from the live Google Business Profile
  // (place ChIJkR37bWkm7CoRu6bfEb_xhZc, verified 2026-07-03). Powers the
  // sitewide GeneralContractor JSON-LD in BaseLayout. Keep the rating/count in
  // sync with GBP as reviews grow.
  schema: {
    type: "GeneralContractor",
    // GBP primary category → the human label used in the business description.
    primaryService: "Water Damage Restoration Service",
    description:
      "Carolina Pro Restoration provides 24/7 emergency water damage restoration, mold remediation, fire and storm damage cleanup, sewage cleanup, crawlspace encapsulation, waterproofing, and full reconstruction across Fort Mill, Tega Cay, Rock Hill, Indian Land, and the rest of York and Lancaster counties, plus the neighboring North Carolina towns. IICRC certified with a 60-minute response goal — one contractor from water extraction and structural drying through complete rebuild — and we bill your insurance directly. Locally owned, women- and Latino-owned, based in Fort Mill, SC.",
    priceRange: "$$",
    foundingDate: "2020",
    languages: ["English", "Spanish"],
    // Stable public asset URLs (not astro:assets-hashed) so JSON-LD stays valid.
    logo: "/logo.png",
    image: "/og-default.jpg",
    // Google Business Profile identifiers.
    placeId: "ChIJkR37bWkm7CoRu6bfEb_xhZc",
    mapUrl: "https://maps.google.com/maps?cid=10918398674570553019",
    // Aggregate rating — live GBP value (4.9★ over 47 reviews, verified 2026-08-25).
    // GOOGLE ONLY. Never fold Yelp/BBB/Facebook counts in here: Google reconciles
    // this against the GBP, and a cross-platform total cannot be verified against
    // the local pack on 2026-07-23). Keep in sync as reviews grow; a count that
    // disagrees with GBP is an inaccurate claim and weakens the entity.
    ratingValue: "4.9",
    reviewCount: "47",
    // Approximate service radius from the Fort Mill HQ (meters). ~30 mi, matching
    // the GBP service area (reaches Gastonia/Monroe). Emitted as a GeoCircle.
    serviceRadiusMeters: 48000,
    // Cities served, Fort Mill first then the SC towns nearest the shop; NC towns
    // follow and must never lead the list. Reinforces areaServed relevance; the
    // optional `wiki` links each City node to its Wikipedia entity (omit where the
    // place is a neighborhood without a clean 1:1 article, e.g. Ballantyne).
    areaServed: [
      { name: "Fort Mill, SC", wiki: "https://en.wikipedia.org/wiki/Fort_Mill,_South_Carolina" },
      { name: "Tega Cay, SC", wiki: "https://en.wikipedia.org/wiki/Tega_Cay,_South_Carolina" },
      { name: "Rock Hill, SC", wiki: "https://en.wikipedia.org/wiki/Rock_Hill,_South_Carolina" },
      { name: "Indian Land, SC", wiki: "https://en.wikipedia.org/wiki/Indian_Land,_South_Carolina" },
      { name: "Lake Wylie, SC", wiki: "https://en.wikipedia.org/wiki/Lake_Wylie,_South_Carolina" },
      { name: "Clover, SC", wiki: "https://en.wikipedia.org/wiki/Clover,_South_Carolina" },
      { name: "York, SC", wiki: "https://en.wikipedia.org/wiki/York,_South_Carolina" },
      { name: "Lancaster, SC", wiki: "https://en.wikipedia.org/wiki/Lancaster,_South_Carolina" },
      { name: "Charlotte, NC", wiki: "https://en.wikipedia.org/wiki/Charlotte,_North_Carolina" },
      { name: "Ballantyne, NC" },
      { name: "Pineville, NC", wiki: "https://en.wikipedia.org/wiki/Pineville,_North_Carolina" },
      { name: "Matthews, NC", wiki: "https://en.wikipedia.org/wiki/Matthews,_North_Carolina" },
      { name: "Mint Hill, NC", wiki: "https://en.wikipedia.org/wiki/Mint_Hill,_North_Carolina" },
      { name: "Waxhaw, NC", wiki: "https://en.wikipedia.org/wiki/Waxhaw,_North_Carolina" },
      { name: "Weddington, NC", wiki: "https://en.wikipedia.org/wiki/Weddington,_North_Carolina" },
      { name: "Indian Trail, NC", wiki: "https://en.wikipedia.org/wiki/Indian_Trail,_North_Carolina" },
      { name: "Stallings, NC", wiki: "https://en.wikipedia.org/wiki/Stallings,_North_Carolina" },
      { name: "Monroe, NC", wiki: "https://en.wikipedia.org/wiki/Monroe,_North_Carolina" },
      { name: "Gastonia, NC", wiki: "https://en.wikipedia.org/wiki/Gastonia,_North_Carolina" },
      { name: "Mount Holly, NC", wiki: "https://en.wikipedia.org/wiki/Mount_Holly,_North_Carolina" },
      { name: "Belmont, NC", wiki: "https://en.wikipedia.org/wiki/Belmont,_North_Carolina" },
    ],
    // Core services offered — becomes a makesOffer list on the business node.
    services: [
      "Water Damage Restoration", "Water Mitigation", "Storm Damage Restoration", "Sewage Cleanup",
      "Burst Pipe Repair", "Basement Flooding Cleanup", "Mold Removal",
      "Fire Damage Restoration", "Air Duct Cleaning", "Crawlspace Encapsulation",
      "Basement & Foundation Waterproofing", "Reconstruction & Rebuild",
    ],
  },

  // Secondary footer nav (out-of-scope pages that still need to exist / link).
  footerLinks: [
    { label: "About Us", href: "/about-carolina-pro-restoration" },
    { label: "Reviews", href: "/reviews-testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "Resources", href: "/resources" },
  ],

  // Footer "Our Service Areas" mini-grid (8 featured cities + View All).
  // Fort Mill points at / — the homepage is the Fort Mill page.
  // Hrefs derived from slugs — the Pineville link is correct here (bug was
  // in the in-body cpr-city-list widget, fixed the same way there).
  footerServiceAreas: [
    { label: "Fort Mill, SC", href: "/" },
    { label: "Rock Hill, SC", href: "/water-damage-restoration-rock-hill-sc" },
    { label: "Tega Cay, SC", href: "/water-damage-restoration-tega-cay-sc" },
    { label: "Indian Land, SC", href: "/water-damage-restoration-indian-land-sc" },
    { label: "Charlotte, NC", href: "/water-damage-restoration-charlotte-nc" },
    { label: "Pineville, NC", href: "/water-damage-restoration-pineville-nc" },
    { label: "Waxhaw, NC", href: "/water-damage-restoration-waxhaw-nc" },
    { label: "Ballantyne, NC", href: "/water-damage-restoration-ballantyne-nc" },
  ],

  copyrightYear: 2026,
  copyright: "All Rights Reserved | Carolina Pro Restoration LLC.",

  // Trust badges shown in footer / proof strips.
  trustBadges: [
    { key: "bbb", alt: "BBB Accredited Business" },
    { key: "iicrc", alt: "IICRC Certified" },
    { key: "ria", alt: "RIA Member" },
    { key: "google", alt: "Google Reviews" },
  ],
} as const;

// Primary navigation — three service/area groups + top-level links.
// Group parents are non-links (href '#') on the live site; rendered as dropdown labels.
export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Water Damage 24/7",
    children: [
      { label: "Water Damage Restoration", href: "/water-damage-restoration" },
      { label: "Water Mitigation", href: "/water-mitigation" },
      { label: "Storm Damage", href: "/storm-damage" },
      { label: "Sewage Cleanup", href: "/sewage-cleanup" },
      { label: "Burst Frozen Pipes", href: "/burst-pipe-repair" },
      { label: "Basement Flooding", href: "/basement-flooding" },
    ],
  },
  {
    label: "Moisture & Air Quality",
    children: [
      { label: "Mold Removal", href: "/mold-removal" },
      { label: "Duct Cleaning", href: "/duct-cleaning" },
      { label: "Crawlspace Issues", href: "/crawlspace" },
      { label: "Waterproofing", href: "/waterproofing" },
    ],
  },
  {
    label: "Rebuild",
    children: [
      { label: "Reconstruction & Remodeling", href: "/reconstruction" },
      { label: "Insurance Reconstruction", href: "/insurance-reconstruction" },
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Flooring Installation & Repair", href: "/flooring-repair" },
      { label: "Drywall Repair", href: "/drywall-repair" },
      { label: "Interior Painting", href: "/interior-painting" },
      { label: "Carpentry & Trim", href: "/carpentry-trim" },
    ],
  },
  {
    label: "Service Areas",
    children: [
      { label: "Fort Mill SC", href: "/" },
      { label: "Rock Hill", href: "/water-damage-restoration-rock-hill-sc" },
      { label: "Indian Land", href: "/water-damage-restoration-indian-land-sc" },
      { label: "Charlotte", href: "/water-damage-restoration-charlotte-nc" },
      { label: "Pineville", href: "/water-damage-restoration-pineville-nc" },
      { label: "Waxhaw", href: "/water-damage-restoration-waxhaw-nc" },
      { label: "More Service Areas", href: "/service-areas" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];
