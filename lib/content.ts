// NORATUN — «նոր տուն», new house. An original brand for a residential sales
// house placing homes across Armenia: apartments in Yerevan, forest houses in
// Dilijan, lake residences at Sevan, slope chalets at Tsaghkadzor.
//
// The SCROLL ARCHITECTURE is modelled on a high-end residence one-pager
// (measured section-by-section): pinned hero with a day/night switch → a brand
// arc → three numbered reasons → the location screen → the concept → a map of travel
// times → collection spec cards → an amenities reel over photography → the
// interiors chapter → the architecture chapter → the credits → a call CTA →
// footer. Every word, name and photograph below is ours.
import type { StaticImageData } from "next/image";

// Photography: free stock and computer-made pictures, kept in assets/photos so
// static imports give real dimensions + automatic blur placeholders.
import phHeroSky from "@/assets/photos/hero-sky.jpg";
import phHeroNight from "@/assets/photos/hero-night.jpg";
import phDilijanForest from "@/assets/photos/dilijan-forest.jpg";
import phSevanLake from "@/assets/photos/sevan-lake.jpg";
import phTsaghkadzorSlope from "@/assets/photos/tsaghkadzor-slope.jpg";
import phInteriorLiving from "@/assets/photos/interior-living.jpg";
import phInteriorKitchen from "@/assets/photos/interior-kitchen.jpg";
import phInteriorBedroom from "@/assets/photos/interior-bedroom.jpg";
import phInteriorBath from "@/assets/photos/interior-bath.jpg";
import phBalcony from "@/assets/photos/balcony.jpg";
import phCourtyard from "@/assets/photos/courtyard.jpg";
import phTailColonnade from "@/assets/photos/homes-tail-colonnade.jpg";
import phHalfStoneKitchen from "@/assets/photos/half-stone-kitchen.jpg";
import phPool from "@/assets/photos/pool.jpg";
import phLanding from "@/assets/photos/komitas-p7-landing.jpg";
import phWhiteHouse from "@/assets/photos/yerevan-day.jpg";
import phQuoteVilla from "@/assets/photos/quote-villa.jpg";
import phShoreKitchen from "@/assets/photos/shore-t2-kitchen.jpg";
import phHouseNight from "@/assets/photos/house-dusk.jpg";
import phDilijanAerial from "@/assets/photos/dilijan-aerial.jpg";
import phGalKitchen from "@/assets/photos/orran-b2-kitchen.jpg";
import phGalLiving from "@/assets/photos/pine-7-living.jpg";
import phGalBedroom from "@/assets/photos/orran-b2-bedroom.jpg";
import phFacade from "@/assets/photos/facade.jpg";
import phStair from "@/assets/photos/stair.jpg";
import phTerrace from "@/assets/photos/terrace.jpg";
import phFourPlaces from "@/assets/photos/four-places.jpg";
import phValley from "@/assets/photos/valley.jpg";

export const brand = {
  word1: "NORA",
  word2: "TUN",
  full: "NORATUN",
  // the script accent under the wordmark — the reference scripts its town
  script: "Hayastan",
  meaning: "«նոր տուն» — a new house",
  tagline: "Residences across Armenia",
  phone: "+374 00 000 000",
  // .example is reserved (RFC 2606), so this can never be a stranger's mailbox
  email: "hello@noratun.example",
  office: "Example Street 00, Yerevan, Armenia",
  year: "2026",
  // ⚠ PLACEHOLDERS. This list was empty on purpose — "no dead links ship" —
  // and the contact map's social rail was asked for, which is the one surface
  // that cannot render without it. These three URLs are NOT verified: they
  // are the handles NORATUN would own, not accounts anyone has checked, and
  // every one of them 404s today. Replace the hrefs with the real profiles
  // before launch, or empty this array again and the rail disappears on its
  // own — every consumer still renders it conditionally.
  // 2026-12-14: emptied again (open-decisions: the three handles 404 or may
  // belong to someone else). Put real, checked profiles here to bring the
  // rail back.
  social: [] as Array<{ label: string; icon: string; href: string }>,
};

// THE HONEST LINE. NORATUN is a concept: no agency, no homes for sale. It
// stands in the footer of EVERY page and beside the contact form.
export const conceptNote = {
  note: "Concept project by Vardan Sahakyan. NORATUN is not a real agency; the homes, areas and contacts are made up.",
  pictures:
    "Pictures: stock photographs and computer-made images. None of them shows a home for sale.",
  form: "This is a concept project by Vardan Sahakyan. NORATUN is not a real agency, so please do not send anything private.",
};

// 1 · HERO — pinned. Two photographs of the same view, by day and by night,
// switched by a control the visitor drives.
export const hero = {
  place: "Yerevan · Dilijan · Sevan · Tsaghkadzor",
  lineA: "A HOUSE",
  lineB: "WORTH THE ROAD HOME",
  switch: { day: "By day", night: "By night" },
  images: { day: phHeroSky, night: phHeroNight },
  alt: {
    day: "A modern stone-and-timber villa beneath a wide blue sky streaked with cloud — a tall palm beside the terrace, wisteria along the balcony, guests by the fire-pit and a long pool below",
    night:
      "The same villa at night under the Milky Way — its eaves traced with light, the rooms glowing, the pool lit from below and the sea beyond the palms",
  },
  cta: "See available homes",
  scrollHint: "Scroll",
  // hotspots over the photograph — pulse pins anchored to its features, as
  // percentages of the frame; the label shows on hover and keyboard focus
  hotspots: [
    { x: "18%", y: "58%", label: "Wisteria terrace" },
    { x: "82%", y: "60%", label: "Palm garden" },
    { x: "70%", y: "76%", label: "Fire-pit lounge" },
  ],
};

// 2 · ARC — the brand arc: a label, a running line, and the section promise.
export const arc = {
  region: ["ARMENIAN", "HIGHLAND"],
  running: "FOUR PLACES, FOUR KINDS OF MORNING",
  promise: ["WHAT WE ASK", "OF EVERY", "HOUSE"],
  // the ring of circular text behind the promise; its word-spacing spreads
  // apart as the dome band arrives
  ring: "A NEW HOUSE · NORATUN · A NEW HOUSE · NORATUN ·",
};

// 4b · THE BLOOM — the procedural line that assembles as you scroll and lands
// on its full weight. Split per word by the component.
export const bloom = {
  line: "A HOUSE IS THE LAST SLOW PURCHASE ANYONE MAKES",
  foot: "Take the time it deserves.",
};

// 13 · THE SKY — clouds drifting across a highland view as the page returns
// to its vertical rhythm.
export const sky = {
  img: phDilijanAerial,
  alt: "Dilijan from the air in autumn — red roofs along the valley road, a lake in the wooded park, a monastery across the river and the snow line beyond",
  city: "Dilijan",
  country: "Armenia",
  note: "40°44′ N · 44°52′ E",
};

// 4 · PULL-QUOTE over photography.
// 3 · THE CONCEPT SCREEN — the reference's held screen after the dome: a bold
// title over its photograph, both changing every four seconds, with a line
// of copy beneath. The three answers to "why here" live on as the three
// slides. Kicker stays fixed.
export const place = {
  label: "How we plan",
  // Two seconds, asked for directly. It was 6000 because 2000 leaves no time
  // to read the line under the frame — the copy is ~120 characters and two
  // seconds is under half a comfortable reading pass. That is a real cost and
  // it is the client's to take; the pause control below is what keeps it
  // compliant (WCAG 2.2.2), and it is reachable by touch, pointer and
  // keyboard. The transitions were re-timed to land inside the two seconds:
  // the title's lift-and-reveal runs ~1.18s on the longest title and the
  // page turn ~0.78s, so a slide comes to rest before the next begins.
  interval: 2000,
  pause: "Pause the slideshow",
  play: "Play the slideshow",
  slides: [
    {
      title: "SMALL ON PURPOSE",
      img: phCourtyard,
      alt: "Stone steps climbing through clipped hedges and ivy beside a residential block",
      copy: "Seventeen homes across the whole country. Few enough that every neighbour ends up with a name, not a door number.",
    },
    {
      title: "NEVER FAR OUT",
      img: phValley,
      alt: "A highland valley under afternoon light, forest in front and snow on the far ridge",
      copy: "Forest, shore or slope, and still back in Yerevan for a school run, a doctor or a late dinner.",
    },
    {
      title: "READY FOR WINTER",
      img: phHalfStoneKitchen,
      alt: "A kitchen in walnut and green with a veined stone island on a polished floor",
      copy: "Local tuff and basalt, timber cut and dried in country, deep-set windows and walls thick enough to keep the winters out.",
    },
  ],
  kicker: ["Small enough", "to know by name"],
};

// 4 · THE PULL — after the concept screen, the estate full-bleed, its sky
// running on from the blue above, and the architecture team's line set
// large in white over the pool, with the credit beneath.
export const pull = {
  img: phQuoteVilla,
  alt: "A long stone-and-timber villa beside a pool, wisteria along its balcony and palms against a plain pale sky",
  quote:
    "Walk the whole place before the coffee goes cold. If you cannot, it is too big for us.",
  by: "Our rule of size",
  of: "Noratun",
};

// 5 · THE CONCEPT — the long statement, set big.
export const concept = {
  label: "THE APPROACH",
  lines: [
    "NORATUN PLACES HOMES IN FOUR ARMENIAN",
    "PLACES ONLY — CHOSEN FOR THEIR AIR,",
    "THEIR WATER AND THEIR QUIET, AND HELD",
    "TO THE SAME BUILDING STANDARD IN EACH.",
  ],
  side: "The idea behind NORATUN: a short list instead of a long one. A small number of addresses, looked at the way you would look at a house for your own family — title, structure, water, winter access, the neighbours — for people who intend to stay.",
  img: phTerrace,
  alt: "A planted roof terrace with a long cushioned bench and timber tables",
};

// 6 · MAP — travel times from Yerevan, the reference's node line.
export const map = {
  // panel 1 — the arrival card that slides up as the chapter reaches the top
  info: {
    label: "Armenia · Southern Caucasus",
    title: ["FOUR PLACES,", "ONE COUNTRY"],
    copy: "Apartments in the capital, and houses where the country goes to breathe — forest, lake and slope.",
  },
  // panel 2 — the oversized title whose lines shear apart as the screen pans,
  // each at its own speed, with a photograph riding between them
  // three short words, one per stepped line, like the reference's NEW /
  // GOLDEN / MILE
  intro: ["THE", "ROAD", "HOME"],
  introCountry: "ARMENIA",
  introImg: phLanding,
  introImgAlt:
    "A bright landing with one glass wall, opening to a timber terrace with potted agaves",
  introCta: "View available homes",
  introHead: "AN HOUR AND A HALF, DOOR TO DOOR",
  introCopy:
    "One road joins the city, the slope, the shore and the forest. Leave after work on Friday and the kettle is on before dark.",
  // panel 3 — the route itself
  pathLabel: "The road home",
  img: phValley,
  alt: "A highland valley under afternoon light",
  nodes: [
    { place: "Yerevan", note: "the city" },
    { place: "Tsaghkadzor", note: "45 min" },
    { place: "Sevan", note: "1 h" },
    { place: "Dilijan", note: "1 h 20" },
  ],
  foot: "Every address is inside ninety minutes of Zvartnots — close enough for a Friday evening, far enough to be somewhere else.",
};

// 7 · COLLECTIONS — the reference's spec cards: bedrooms, area, one line.
export type Collection = {
  slug: string;
  place: string;
  name: string;
  bedrooms: string;
  area: string;
  copy: string;
  img: StaticImageData;
  alt: string;
  status?: "soon";
};

export const collections: Collection[] = [
  {
    slug: "yerevan-apartments",
    place: "Yerevan",
    name: "CITY APARTMENTS",
    bedrooms: "1 — 3",
    area: "48 — 140 m²",
    copy: "Kentron and Arabkir addresses in tuff-faced buildings, most with a closed balcony deep enough to eat on.",
    img: phTerrace,
    alt: "A planted roof terrace with a long cushioned bench, the city rising behind it",
  },
  {
    slug: "dilijan-houses",
    place: "Dilijan",
    name: "FOREST HOUSES",
    bedrooms: "3 — 4",
    area: "160 — 260 m²",
    copy: "Detached houses inside the national park boundary, timber and stone, each with its own treeline and no house in view.",
    img: phDilijanForest,
    alt: "Pine forest climbing a ridge at sundown",
  },
  {
    slug: "sevan-residences",
    place: "Sevan",
    name: "LAKE RESIDENCES",
    bedrooms: "2 — 4",
    area: "120 — 210 m²",
    copy: "Low residences set back from the shore road, every main room turned to the water and the light coming off it.",
    img: phShoreKitchen,
    alt: "A pale kitchen and dining table along a wall of tall windows",
  },
  {
    slug: "tsaghkadzor-chalets",
    place: "Tsaghkadzor",
    name: "SLOPE CHALETS",
    bedrooms: "2 — 5",
    area: "140 — 300 m²",
    copy: "Chalets on the lower slope, ski-out in winter and walkable to the ropeway, built for a house that is full in both seasons.",
    img: phTsaghkadzorSlope,
    alt: "A chalet under heavy snow at the treeline",
    status: "soon",
  },
];

export const collectionsIntro = {
  running: "CITY, FOREST, LAKE OR SLOPE",
  lines: [
    "FROM A FIRST FLAT OF 48 M²",
    "TO A HOUSE OF 300 M² WITH",
    "ROOM FOR GRANDCHILDREN.",
  ],
};

// 8 · AMENITIES — a reel of what an address carries, over photography.
export const amenities = {
  kicker: "(Amenities)",
  title: "WHAT COMES WITH THE ADDRESS",
  // The six carry a label, a place on the photograph and one line each. No
  // picture of their own: the deck and the band both show the grounds at
  // dusk behind all of them, which is the one photograph that is actually of
  // the thing this band is about.
  items: [
    {
      label: "Closed courtyard",
      x: "18%",
      y: "66%",
      note: "Gated, planted, and a place a child can be let out into.",
    },
    {
      label: "Water that works",
      x: "50%",
      y: "84%",
      note: "Storage and pressure sized for the whole building, not the ground floor.",
    },
    {
      label: "Winter access",
      x: "83%",
      y: "62%",
      note: "A road that is cleared before the first car has to leave.",
    },
    {
      label: "Heat that holds",
      x: "50%",
      y: "57%",
      note: "Underfloor throughout, and walls insulated for a highland winter.",
    },
    {
      label: "Parking and charging",
      x: "9%",
      y: "52%",
      note: "One space per home, conduit run for a charger whether or not you want one now.",
    },
    {
      label: "Fibre",
      x: "62%",
      y: "38%",
      note: "Two providers to the door, so working from the house is not a gamble.",
    },
  ],
  // the one photograph the desktop screen keys its list to; each item's
  // x/y above is where its label floats on this picture
  img: phHouseNight,
  alt: "A long low house at dusk, its rooms lit, seen across a glowing pool",
  // the statement set large, bottom left
  statement:
    "What comes with the address is settled before the first family moves in: courtyard, water, road, heat, parking, fibre.",
  cta: "Ask what is included",
};

// 9 · INTERIORS — the reference's "space to live in" chapter.
export const interiors = {
  title: ["WARM", "BEFORE", "YOU"],
  script: "arrive",
  // the chapter's statement, set staggered in the condensed didone — the
  // first line stepped in, the rest flush
  statement: [
    "THE HEATING IS ON. BRING",
    "THE BIG TABLE, THE BOOKS",
    "AND EVERYONE YOU LOVE",
  ],
  copy: "Handed over finished, not “ready for finishing”: floors laid, kitchen fitted, bathrooms tiled, doors hung. What is left for the owner is furniture and opinion.",
  standard: [
    "Underfloor heating in every room",
    "Zoned climate control",
    "Triple glazing on exposed elevations",
    "Solid oak floors, oiled not lacquered",
    "Fitted kitchen with local stone tops",
  ],
  optional: [
    "Wood-burning stove and flue",
    "Sauna or hammam",
    "Roof solar and battery",
    "Cellar shelving and racking",
  ],
  images: [
    {
      src: phInteriorKitchen,
      alt: "A marble kitchen island with a window above the sink",
    },
    {
      src: phInteriorBedroom,
      alt: "A bedroom in linen and pale wood under a pendant light",
    },
    {
      src: phInteriorBath,
      alt: "A pale stone bathroom with a freestanding bath and a lit recess",
    },
    {
      src: phBalcony,
      alt: "A planted balcony with a cushioned sofa and flowering pots",
    },
  ],
  cta: "Ask about the finishes",
  // the chapter-foot gallery (the reference's rail-73 slider) — three
  // renders of the rooms as they are handed over, and one photograph
  gallery: [
    {
      src: phGalKitchen,
      alt: "A white kitchen with a dark stone island and a dining table by the terrace doors",
    },
    {
      src: phGalLiving,
      alt: "An open living room, dining table and concrete kitchen island beside a shaded terrace",
    },
    {
      src: phGalBedroom,
      alt: "A timber-lined bedroom with a wall of glass onto a small planted deck",
    },
    {
      src: phInteriorLiving,
      alt: "City apartment living room with tall windows and pale walls",
    },
  ],
};

// 10 · ARCHITECTURE — the credits chapter, giant word behind photography.
export const architecture = {
  word: "ARCHITECTURE",
  // the sequence's single photograph: its two frames each window their own
  // slice of it, so closing the gap between them makes the picture whole
  frame: {
    src: phWhiteHouse,
    alt: "A white two-storey house with deep terraces behind a long pool",
  },
  copy: "A deep overhang for August, a wall that holds heat for January, and a roofline that does not argue with the ridge behind it.",
  images: [
    { src: phStair, alt: "A cream plaster stair rising into soft light" },
    {
      src: phFacade,
      alt: "Angular glazed balconies stacked across a pale facade",
    },
  ],
  // the credits screen: each line opens one line of fact beneath it
  credits: [
    { label: "Concept & build", info: "Vardan Sahakyan, Yerevan." },
    {
      label: "Homes & plans",
      info: "Made up for this concept. Nothing here is for sale.",
    },
    {
      label: "Pictures",
      info: "Stock photographs and computer-made images.",
    },
    {
      label: "2026",
      info: "A concept project, not a real agency.",
    },
  ],
};

// 10c · VIEWS — the picture fills the screen while the type climbs over it at
// its own rate; then the picture pulls back into a frame and the wine field
// opens on all four sides, carrying on into the call and the footer.
export const views = {
  title: ["WATER BEFORE", "BREAKFAST"],
  sub: "The Sevan homes",
  cta: "View available homes",
  img: phSevanLake,
  alt: "A wooden jetty reaching into a still blue lake with forest on the far shore",
};

// 11 · CTA — book a call.
export const cta = {
  lines: ["TELL US WHO", "IS MOVING IN,"],
  script: "we will say",
  tail: "WHERE TO LOOK",
  copy: "Fifteen minutes on the phone settles more than a week of listings: which of the four places fits how you actually live, how much house you need there, and which home to look at first.",
  button: "Book a call",
  img: phTerrace,
  alt: "A roof terrace with a long bench and low timber tables",
};

// 11b · CONTACT — its own page, the reference's contact screen.
//
// Three columns of label-over-value on a pale blue ground, under a title set
// at the same 172.8/400/0.87 as the home page's close, then the site plan
// full-bleed beneath with one label on it. Nothing here is new information:
// the address, the phone and the email are brand's own, so the page cannot
// drift out of step with the footer that repeats them.
export const contact = {
  title: "CONTACT US",
  lead: "Tell us who will live there and in which months. It says more than a budget, and it usually leaves two homes worth driving out to see.",
  columns: [
    {
      label: "Write us",
      items: [{ text: brand.email, href: `mailto:${brand.email}` }],
    },
    {
      label: "Sales office",
      items: [{ text: brand.office }],
      second: {
        label: "Where the homes are",
        items: [{ text: "Yerevan · Dilijan · Sevan · Tsaghkadzor" }],
      },
    },
    {
      label: "Talk to us",
      items: [
        { text: brand.phone, href: `tel:${brand.phone.replace(/[^\d+]/g, "")}` },
        { text: "Book a call", call: true },
      ],
    },
  ],
  hours: "Daily 09:00 – 19:00",
  map: {
    img: phFourPlaces,
    alt: "A sketch map: one road runs from Yerevan past Tsaghkadzor to Sevan, on the lake, and over to Dilijan",
    label: "Sales office",
    // The plate that sits over the drawing, with the seal on its right and a
    // pointer under it aimed at the office's own block.
    plate: { label: "Sales office", hours: "Daily 09:00 – 19:00" },
    orb: { label: ["Book a call", "now"] },
    // The reference pins local landmarks on its plan. Pinning OUR OWN
    // collections instead says something the visitor can act on — which part
    // of the estate each name refers to — and invents no third-party places.
    // x/y are percentages of the map band, not of the plate.
    // Positions are chosen against the drawing AND against the plate: Pine
    // lane began at 47/46, directly under the plate, and was invisible.
  },
  // The courtyard, after the plan: the drawing says where, this says what it
  // is like to be there. It carries the same arrival and drift as every other
  // photograph on the site, then the footer runs on underneath.
  court: {
    img: phBalcony,
    alt: "A planted balcony with a cushioned sofa and flowering pots",
    caption: "A balcony in May",
  },
};

// 12 · FOOTER
export const footer = {
  toTop: "To top",
  officeLabel: "Sales office",
  // set on two lines, as the reference sets its own address
  office: ["Example Street 00", "Yerevan, Armenia"],
  rights: "All rights reserved",
  contactLabel: "Contact",
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of use", href: "/terms" },
  ],
};

// The contact dialog — same honesty rules as every other build here: it says
// what happened to the message, and promises nothing that will not happen.
export const callModal = {
  // The reference's dialog opens with ONE line, set in the script face, and
  // nothing above it — no kicker, no headline. No call-back is promised:
  // there is no sales office to make it.
  script: "Book a call",
  lead: "Leave your details and say which home or place you are asking about.",
  fields: {
    name: "Name",
    phone: "Phone",
    email: "Email",
    message: "Message",
  },
  send: "Request the call",
  sending: "Sending",
  // No tick-box: the reference asks for none, and the box was never sent to
  // the endpoint or checked there — it only stood between a typed form and
  // the send. Submitting IS the agreement, and the policy is one tap away.
  agree: "By submitting, you agree to our",
  privacy: "Privacy policy",
  // The delivered state takes over the whole window rather than adding a line
  // above the form: the same lake ground, the same script face, the same seal
  // — only the right-hand column changes, from the four fields to this.
  ok: {
    script: "Thank you",
    // `sent`: a real mailbox accepted it. `logged`: nothing was set up to
    // receive it, so nothing left this site and nothing was kept.
    sent: {
      lead: "Your message was sent.",
      when: "It went to Vardan Sahakyan, who made this concept site.",
    },
    logged: {
      lead: "The form works, but nothing was sent.",
      when: "This is a concept site, not a real agency. Your message was not saved.",
    },
    aboutLabel: "Your message was about",
    done: "Close",
  },
  failed: "That didn't send. Please try again in a minute.",
  fix: "Some details still need attention:",
  close: "Close",
};

// 13 · /HOMES — the catalog page. Anatomy from the reference's listing page:
// a giant didone title over a flower stamp, a working filter row, a 3-across
// grid of "blueprint cards" (technical frame, square contain plan, spec rows)
// with photo tiles mixed in, a vertical place rail fixed at the left, then a
// closing chapter and the footer. Every listing below is our own invention;
// the plans are original room diagrams drawn as SVG geometry.
// A room rectangle in the plan's own 100 x 70 drafting grid. `label` and
// `area` are printed inside the room; `out` marks garden and terrace, which
// draw tinted and never count toward the interior area.
export type Room = {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  area?: number;
  out?: true;
};
// Every home draws TWO plans, upper level first. Where a home is single
// storey the second is its outdoor level, which is the honest drawing.
// A level is drawn one of two ways: from the architect's own sheet — `img`
// is the panel cut out of it, `alt` says what that drawing shows — or, for a
// home with no sheet yet, from a room schedule the FloorPlan component draws.
export type Level = {
  caption: string;
  img?: StaticImageData;
  alt?: string;
  rooms?: Room[];
};

export type Listing = {
  id: string;
  code: string; // the № on the card
  name: string;
  place: "Yerevan" | "Dilijan" | "Sevan";
  kind: string;
  typology: Typology;
  block: string;
  floor: string;
  // Both are read off the sheet and NEVER estimated: bedrooms is the count of
  // rooms drawn with a bed; area is the sum of the interior rooms the sheet
  // numbers. A sheet that draws no bed, or numbers too few of its rooms,
  // leaves the value null and the card simply omits it.
  bedrooms: number | null;
  area: number | null; // m², the rooms as numbered on the sheet
  terrace: number; // m² outdoor, quoted separately as the reference does
  completion: string; // "2Q 2027"
  level: string; // "Floor 4" | "Plot 5.5 a"
  status: "available" | "reserved";
  // The study sheet these plans were cut from ("v15"), served whole at
  // public/sheets/v15.jpg — the reference's "PDF", ours being the drawing
  // the facts above were actually read off.
  sheet: string;
  // Cars the sheet draws bays for. Null where it draws none, or draws them
  // without making the count legible — never a guess.
  parking: number | null;
  // A home's OWN photography, where it has any. homeGallery below is shared
  // by every address in a place; this overrides it for one home only.
  gallery?: Array<{ src: StaticImageData; alt: string }>;
  // One or two sentences naming ONLY rooms the sheet draws.
  description: string;
  // Six to eight things the sheet draws. No brands, no ratings, no claims
  // about a building nobody has photographed yet.
  benefits: string[];
  note: string;
  levels: Level[];
};

// NORATUN's equivalents of the reference's four typologies
export const TYPOLOGIES = [
  "Garden + lower level",
  "Garden level",
  "Penthouse",
  "Duplex",
] as const;
export type Typology = (typeof TYPOLOGIES)[number];

// The gallery on a home's own page, by place. Alts describe what each
// photograph actually shows — they are reused verbatim from where the same
// photograph already appears on the site.
export const homeGallery: Record<
  Listing["place"],
  Array<{ src: StaticImageData; alt: string }>
> = {
  Yerevan: [
    {
      src: phInteriorLiving,
      alt: "City apartment living room with tall windows and pale walls",
    },
    {
      src: phInteriorKitchen,
      alt: "A marble kitchen island with a window above the sink",
    },
    {
      src: phBalcony,
      alt: "A planted balcony with a cushioned sofa and flowering pots",
    },
  ],
  Dilijan: [
    { src: phDilijanForest, alt: "Pine forest climbing a ridge at sundown" },
    { src: phStair, alt: "A cream plaster stair rising into soft light" },
    {
      src: phCourtyard,
      alt: "Terraced planting and clipped hedges climbing beside a residential block",
    },
  ],
  Sevan: [
    { src: phSevanLake, alt: "A wooden jetty reaching into a still lake" },
    {
      src: phTerrace,
      alt: "A planted roof terrace with a long cushioned bench and timber tables",
    },
    {
      src: phInteriorBath,
      alt: "A pale stone bathroom with a freestanding bath and a lit recess",
    },
  ],
};

// The closing band's photograph on a home's own page. One per place, so a
// town house never closes on a lake. Alts are verbatim from where each of
// these photographs already appears on the site.
export const placeClose: Record<
  Listing["place"],
  { src: StaticImageData; alt: string }
> = {
  Yerevan: {
    src: phTerrace,
    alt: "A roof terrace with a long bench and low timber tables",
  },
  Dilijan: {
    src: phDilijanForest,
    alt: "Pine forest climbing a ridge at sundown",
  },
  Sevan: { src: phSevanLake, alt: "A wooden jetty reaching into a still lake" },
};

// the seventeen homes live in lib/listings.ts, one entry per plan sheet
export { listings } from "./listings";

export const homesPage = {
  kicker: "(Available now)",
  title: "HOMES",
  sub: "Seventeen houses across three places — town houses in Yerevan, forest houses in Dilijan, lake houses at Sevan. Tsaghkadzor joins for the winter season.",
  // the reference opens its listing page with three intro blocks; these are ours
  intro: [
    {
      title: "The whole list",
      copy: "Seventeen homes and no more. The list you are reading is the whole of it, short enough to read in one sitting.",
    },
    {
      title: "Ready for winter",
      copy: "Local tuff and basalt, timber cut and dried in country, deep-set windows. Nothing is finished in a material that looks tired in five winters.",
    },
    {
      title: "Handed over finished",
      copy: "Floors laid, kitchen fitted, bathrooms tiled, doors hung. What is left for the owner is furniture and opinion.",
    },
  ],
  legend:
    "The plans are computer-made study sheets, cut to the drawing; the homes are made up. An area is the sum of the rooms numbered on that sheet, garages and terraces aside — where a sheet numbers too few of its rooms, no total is shown.",
  typologyLabel: "Typology",
  bedsLabel: "Bedrooms",
  sortLabel: "Sort by",
  resetLabel: "Reset",
  allLabel: "All",
  bedsAny: "All",
  beds3plus: "3+",
  sortOptions: [
    { v: "relevant", label: "Relevant" },
    { v: "smallest", label: "Smallest area" },
    { v: "largest", label: "Largest area" },
  ] as const,
  onlyAvailable: "Only available",
  placeAll: "All places",
  soon: "Tsaghkadzor — soon",
  shown: (n: number, total: number) => `${n} of ${total} homes shown`,
  empty:
    "Nothing matches that mix — loosen a filter, or start again with Reset.",
  ask: "Ask about",
  statusLabel: { available: "Available", reserved: "Reserved" },
  // the sticky side panel
  panel: {
    title: ["SELECT", "A HOME"],
    call: "Book a call",
    contact: "Contact",
  },
  completionLabel: "Completion",
  terraceLabel: "Terrace",
  // /homes/[id]
  detail: {
    back: "All homes",
    code: (c: string) => `No. ${c}`,
    completion: "Completion",
    tabs: { info: "Info", benefits: "Benefits" },
    request: "Submit a request",
    // the round button beside the request pill. The reference's says PDF and
    // opens a brochure; ours opens the study sheet itself.
    sheet: "Sheet",
    sheetTitle: (name: string) => `Open the study sheet for ${name} (JPEG)`,
    similar: "Also worth a look",
    similarSub: ["Close to this one", "in size or place"],
    viewAll: "View all",
    // the closing band. The one-pager closes on the lake; a home's page
    // closes on the list, which is true wherever the home is.
    closeTitle: ["THE WHOLE", "LIST"],
    closeSub: "Yerevan · Dilijan · Sevan",
    closeCta: "See every home",
    crumbs: ["Home", "Select a home"],
    levels: "Levels",
    specLabel: "The schedule",
    galleryLabel: "The finish",
    callLabel: "Ask about this home",
    callCopy:
      "Fifteen minutes on the phone settles whether this one fits how you actually live, and which other home is worth a look.",
    spec: {
      code: "Reference",
      typology: "Typology",
      place: "Place",
      block: "Block",
      floor: "Level",
      bedrooms: "Bedrooms",
      area: "Rooms as numbered",
      terrace: "Terrace",
      completion: "Completion",
      status: "Status",
      // what the schedule says when the sheet does not give the figure
      unnumbered: "Not numbered on the sheet",
      undrawn: "No bed drawn on the sheet",
      parking: "Parking spaces",
    },
  },
  // Three photo tiles now, spaced through the grid — one after the fourth
  // card, one after the ninth, one after the fourteenth.
  tiles: [
    {
      img: phHalfStoneKitchen,
      alt: "A kitchen in walnut and green with a veined stone island on a polished floor",
    },
    {
      img: phGalLiving,
      alt: "An open living room, dining table and concrete kitchen island beside a shaded terrace",
    },
    {
      img: phLanding,
      alt:
        "A bright landing with one glass wall, opening to a timber terrace with potted agaves",
    },
  ],
  tail: {
    running: "SEVENTEEN HOMES ON ONE LIST — TOWN, FOREST AND LAKE",
    lines: ["IF THE RIGHT ONE", "IS NOT HERE TODAY,"],
    script: "it may be",
    tailWord: "HERE FRIDAY.",
    copy: "Fifteen minutes on the phone settles which of the places fits how you live, and which home to look at first.",
    button: "Book a call",
    back: "The four collections",
    img: phTailColonnade,
    alt: "A stone colonnade of arches and columns hung with bougainvillea, lavender in the beds beneath and the sea beyond the trees",
  },
};

export const nav = [
  { label: "Homes", href: "/homes" },
  // was "The approach" -> #approach. The reference's third link is CONTACT and
  // it leads to a page; the approach section is untouched and still reachable
  // from the phone menu's chapter list below.
  { label: "Contact", href: "/contact" },
  { label: "Book a call", href: "#call" },
];
// the nav's hairline lockup: two stacked display lines split by a rule (the
// reference's SELECT / AN APARTMENT). It points where the homes are, so on
// wide screens it stands in for the plain "Homes" link above.
export const navCta = { lines: ["Select", "a home"], href: "/homes" };

// The chapter index the phone pill opens. The page is 23.7 phone viewports
// and the desktop rail — which carries the site's shared coordinate — is
// hidden there, so without this a visitor can only reach a band by scrolling
// to it. Every label below is an EXISTING string from this file or a
// section's own accessible name; nothing new is written for the menu.
export const chapters: Array<{ id: string; label: string }> = [
  { id: "main", label: brand.full },
  { id: "approach", label: concept.label },
  { id: "concept", label: place.label },
  { id: "voice", label: pull.by },
  { id: "slow", label: bloom.foot },
  { id: "where", label: map.info.title.join(" ") },
  { id: "sky", label: `${sky.city}, ${sky.country}` },
  { id: "collections", label: navCta.lines.join(" ") },
  { id: "amenities", label: amenities.title },
  {
    id: "interiors",
    label: `${interiors.title.join(" ")} ${interiors.script}`,
  },
  { id: "architecture", label: architecture.word },
  { id: "credits", label: "Credits" },
  { id: "views", label: views.title.join(" ") },
  { id: "call", label: cta.button },
];
