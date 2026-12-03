// =============================================================================
// PASTORS
// -----------------------------------------------------------------------------
// Pastors of The Praise Parish and the parishes under Lagos Province 132.
//
// Every pastor in this list automatically gets:
//   1. a card on the Leadership page, under their category, and
//   2. their own page at /about/leadership/<id>
//      e.g. /about/leadership/sina-and-peace-alabi
//
// TO ADD A PASTOR (zonal pastors included):
//   - copy the example at the bottom of this file into the list
//   - put their photos in the /public folder
//   - fill in the fields. Every field after `category` is optional except
//     `image`, so leave out anything you do not have yet.
//   - `id` becomes the web address of their page, so use lowercase words
//     joined with dashes and keep it unique.
// =============================================================================

export type PastorCategory = "headquarters" | "zonal" | "branch" | "past";

export interface Pastor {
  id: string;
  name: string;
  /** Name the congregation uses, e.g. "P.S" */
  known?: string;
  spouse?: string;
  role: string;
  category: PastorCategory;
  /** Parish they lead, e.g. "RCCG Grace Parish" */
  parish: string;
  /** Zonal pastors only: the zone they oversee, e.g. "Zone 1" */
  zone?: string;
  location?: string;
  /** e.g. "Since 2015" or "2004 to 2012" */
  years?: string;
  /** Card photo: a photo of the couple works well */
  image: string;
  imagePosition?: string;
  /** Extra photos shown in the profile, e.g. one of each spouse */
  photos?: { src: string; caption: string }[];
  bio: string[];
  focus?: string[];
  phone?: string;
  email?: string;
}

// Order the categories appear in on the Leadership page.
export const categoryOrder: PastorCategory[] = ["headquarters", "zonal", "branch", "past"];

export const categoryLabels: Record<PastorCategory, string> = {
  headquarters: "Headquarters",
  zonal: "Zonal pastors",
  branch: "Branch pastors",
  past: "Past pastors",
};

export const categoryIntro: Record<PastorCategory, string> = {
  headquarters: "Pastoral leadership at The Praise Parish, Lagos Province 132 headquarters.",
  zonal: "Pastors overseeing the zones of Lagos Province 132.",
  branch: "Pastors leading the parishes under Lagos Province 132.",
  past: "Pastors who served the parish and the province before.",
};

export const pastors: Pastor[] = [
  {
    id: "sina-and-peace-alabi",
    name: "Pastor Sina Alabi",
    known: "P.S",
    spouse: "Pastor Mrs. Peace Alabi",
    role: "Provincial pastor, LP132",
    category: "headquarters",
    parish: "RCCG The Praise Parish",
    location: "Ora Estate, Epe",
    image: "/mpps.jpg",
    imagePosition: "center 25%",
    photos: [
      { src: "/ps.jpg", caption: "Pastor Sina Alabi" },
      { src: "/mp1.jpg", caption: "Pastor Mrs. Peace Alabi" },
    ],
    bio: [
      "Pastor Sina Alabi, known around the parish as P.S, leads The Praise Parish and teaches God's Word. He has more than 15 years in ministry, and a heart for people who do not yet know Christ.",
      "Pastor Mrs. Peace Alabi serves alongside him as associate pastor, through pastoral care, counselling and ministry to women.",
    ],
    focus: ["Teaching", "Evangelism", "Pastoral care", "Counselling", "Women's ministry"],
  },

  // Example: copy this block, remove the // marks and fill it in.
  // {
  //   id: "firstname-lastname",
  //   name: "Pastor Firstname Lastname",
  //   spouse: "Pastor Mrs. Firstname Lastname",
  //   role: "Parish pastor",
  //   category: "zonal",             // "headquarters", "zonal", "branch" or "past"
  //   zone: "Zone 1",                 // zonal pastors only: the zone they oversee
  //   parish: "RCCG Name of Parish",
  //   location: "Area, Epe",
  //   years: "Since 2018",
  //   image: "/photo-of-couple.jpg",
  //   bio: ["A sentence or two about them."],
  //   focus: ["Youth", "Prayer"],
  //   phone: "+234 800 000 0000",
  // },
];

// -----------------------------------------------------------------------------
// HELPERS used by the individual pastor pages
// -----------------------------------------------------------------------------

/** Finds one pastor by the `id` in the page address. */
export function getPastor(id: string): Pastor | undefined {
  return pastors.find((p) => p.id === id);
}

/** Web address of a pastor's own page. */
export function pastorHref(pastor: Pastor): string {
  return `/about/leadership/${pastor.id}`;
}
