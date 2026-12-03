// =============================================================================
// CHURCHES OF LAGOS PROVINCE 132
// -----------------------------------------------------------------------------
// The Praise Parish is the headquarters of RCCG Lagos Province 132. The
// province is split into AREAS, and each area has PARISHES under it.
//
// This one file drives:
//   - the Churches page (/churches): every area as a section, with its
//     parishes listed underneath
//   - one mini landing page per parish (/churches/<id>)
//
// TO ADD AN AREA
//   Copy an entry in `areas` and change it. `id` must be unique: lowercase
//   words joined with dashes, e.g. "area-4". Areas appear in the order listed.
//
// TO ADD A PARISH
//   Copy an entry in `parishes`, set `areaId` to the area it belongs to,
//   and fill in what you have. Only `id`, `name`, `areaId`, `address` and
//   `about` are required; everything else is optional and simply hidden
//   when left out. `id` becomes the page address: /churches/<id>
//
// PHOTOS
//   Put the photo in the /public folder and set `image: "/file-name.jpg"`.
//   A parish without a photo gets a branded navy-and-plum header instead.
//
// THEIR OWN WEBSITE
//   If a parish has its own site, set `website: "https://..."` and a
//   "Visit our website" button appears on its card and its page.
//
// IMPORTANT: every entry marked `sample: true` below is a PLACEHOLDER to show
// the layout. Replace them with the real areas and parishes, then delete the
// `sample` lines. Sample entries show a small "Sample" badge on the site.
// =============================================================================

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

/** One line of a parish's weekly order of service. */
export interface ParishService {
  /** e.g. "Sunday service" */
  name: string;
  /** e.g. "Sundays, 8:00 am" */
  time: string;
}

export interface Area {
  id: string;
  /** e.g. "Area 1" */
  name: string;
  /** Optional nickname for the area, e.g. "Epe Central" */
  label?: string;
  /** Pastor in charge of the area, e.g. "Pastor A. B. Name" */
  pastor?: string;
  /** id of the parish that serves as the area's headquarters */
  hqParishId?: string;
  /** One or two sentences about the area */
  description?: string;
  /** Placeholder entry: remove once real details are in */
  sample?: boolean;
}

export interface Parish {
  id: string;
  /** Full name, e.g. "RCCG Grace Parish" */
  name: string;
  /** Which area it belongs to. Leave out only for the province headquarters. */
  areaId?: string;
  /** True only for The Praise Parish */
  isProvinceHq?: boolean;
  /** e.g. "Pastor and Pastor Mrs. Name" */
  pastor?: string;
  /** Short street address, e.g. "12 Church Street, Epe" */
  address: string;
  /** Google Maps link. Built from the address when left out. */
  mapsUrl?: string;
  /** Year founded, e.g. "2008" */
  established?: string;
  /** Photo in /public, e.g. "/grace-parish.jpg" */
  image?: string;
  imagePosition?: string;
  /** Short line under the name on the parish's page */
  tagline?: string;
  /** A few paragraphs about the parish */
  about: string[];
  services?: ParishService[];
  phone?: string;
  email?: string;
  /** The parish's own website, if it has one */
  website?: string;
  /** Placeholder entry: remove once real details are in */
  sample?: boolean;
}

// -----------------------------------------------------------------------------
// AREAS
// -----------------------------------------------------------------------------
export const areas: Area[] = [
  {
    id: "area-1",
    name: "Area 1",
    label: "Area name",
    pastor: "Area pastor's name",
    hqParishId: "sample-parish-1",
    description: "A short description of the area and the communities its parishes serve.",
    sample: true,
  },
  {
    id: "area-2",
    name: "Area 2",
    label: "Area name",
    pastor: "Area pastor's name",
    hqParishId: "sample-parish-4",
    description: "A short description of the area and the communities its parishes serve.",
    sample: true,
  },
  {
    id: "area-3",
    name: "Area 3",
    label: "Area name",
    pastor: "Area pastor's name",
    hqParishId: "sample-parish-6",
    description: "A short description of the area and the communities its parishes serve.",
    sample: true,
  },
];

// -----------------------------------------------------------------------------
// PARISHES
// The first entry is the province headquarters (real details).
// -----------------------------------------------------------------------------

// Order of service shared by the sample parishes, so the layout can be seen.
const sampleServices: ParishService[] = [
  { name: "Sunday school", time: "Sundays, 8:00 am" },
  { name: "Sunday service", time: "Sundays, 9:00 am" },
  { name: "Bible study", time: "Tuesdays, 5:00 pm" },
  { name: "Prayer meeting", time: "Thursdays, 5:00 pm" },
];

const sampleAbout = [
  "A short welcome from the parish: who they are, the community they serve, and what a visitor can expect on a Sunday.",
  "A second paragraph can cover the parish's history, its ministries, or an invitation to come and worship.",
];

export const parishes: Parish[] = [
  // ---------------------------------------------------------------------------
  // PROVINCE HEADQUARTERS
  // ---------------------------------------------------------------------------
  {
    id: "the-praise-parish",
    name: "RCCG The Praise Parish",
    isProvinceHq: true,
    pastor: "Pastor Sina Alabi and Pastor Mrs. Peace Alabi",
    address: "Ora Estate, Majoda, Epe, Lagos State",
    mapsUrl: "https://maps.google.com/?q=Ora+Estate+Epe+Lagos+Nigeria",
    established: "1999",
    image: "/epe6.jpg",
    tagline: "Lagos Province 132 headquarters. The Favoured Family.",
    about: [
      "The Praise Parish is the headquarters of RCCG Lagos Province 132, meeting in Ora Estate, Majoda, Epe.",
      "We meet to worship the Lord God Almighty; we learn from the Bible and encourage one another. Your seat is waiting for you here.",
    ],
    services: [
      { name: "Early risers service", time: "Sundays, 7:30 am" },
      { name: "Sunday school", time: "Sundays, 8:00 am" },
      { name: "Second service", time: "Sundays, 9:00 am" },
      { name: "Bible study", time: "Tuesdays, 5:00 pm" },
      { name: "Divine mercy hour", time: "Wednesdays, 8:30 am" },
      { name: "Moving mountains", time: "Thursdays, 5:00 pm" },
    ],
    phone: "+234 801 234 5678",
    email: "info@rccgpraiseparish.org",
  },

  // ---------------------------------------------------------------------------
  // AREA 1 (sample)
  // ---------------------------------------------------------------------------
  { id: "sample-parish-1", name: "Sample Parish 1", areaId: "area-1", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },
  { id: "sample-parish-2", name: "Sample Parish 2", areaId: "area-1", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, website: "https://example.com", sample: true },
  { id: "sample-parish-3", name: "Sample Parish 3", areaId: "area-1", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },

  // ---------------------------------------------------------------------------
  // AREA 2 (sample)
  // ---------------------------------------------------------------------------
  { id: "sample-parish-4", name: "Sample Parish 4", areaId: "area-2", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },
  { id: "sample-parish-5", name: "Sample Parish 5", areaId: "area-2", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },

  // ---------------------------------------------------------------------------
  // AREA 3 (sample)
  // ---------------------------------------------------------------------------
  { id: "sample-parish-6", name: "Sample Parish 6", areaId: "area-3", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },
  { id: "sample-parish-7", name: "Sample Parish 7", areaId: "area-3", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },
  { id: "sample-parish-8", name: "Sample Parish 8", areaId: "area-3", pastor: "Parish pastor's name", address: "Street address, Epe", about: sampleAbout, services: sampleServices, sample: true },
];

// -----------------------------------------------------------------------------
// HELPERS used by the pages. Nothing to edit below this line.
// -----------------------------------------------------------------------------

/** The province headquarters parish (The Praise Parish). */
export const provinceHq = parishes.find((p) => p.isProvinceHq)!;

/** Finds one parish by the id in its page address. */
export function getParish(id: string): Parish | undefined {
  return parishes.find((p) => p.id === id);
}

/** Finds one area by id. */
export function getArea(id?: string): Area | undefined {
  return id ? areas.find((a) => a.id === id) : undefined;
}

/** Every parish in an area, with the area headquarters first. */
export function parishesInArea(area: Area): Parish[] {
  return parishes
    .filter((p) => p.areaId === area.id)
    .sort((a, b) => Number(b.id === area.hqParishId) - Number(a.id === area.hqParishId));
}

/** True when this parish is the headquarters of its area. */
export function isAreaHq(parish: Parish): boolean {
  return areas.some((a) => a.hqParishId === parish.id);
}

/** Web address of a parish's own page on this site. */
export function parishHref(parish: Parish): string {
  return `/churches/${parish.id}`;
}

/** Google Maps link: the one given, or one built from the address. */
export function parishMapsUrl(parish: Parish): string {
  return parish.mapsUrl ?? `https://maps.google.com/?q=${encodeURIComponent(`${parish.name}, ${parish.address}`)}`;
}

/** "SP" from "Sample Parish": used on cards that have no photo. */
export function parishInitials(parish: Parish): string {
  return parish.name
    .replace(/^RCCG\s+/i, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w) && !/^(the|of|and)$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

/** Number of parishes in the whole province, headquarters included. */
export const parishCount = parishes.length;
