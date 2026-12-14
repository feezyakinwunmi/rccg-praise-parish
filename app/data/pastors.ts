// =============================================================================
// PASTORS
// -----------------------------------------------------------------------------
// Pastors of The Praise Parish and the parishes under Lagos Province 132.
//
// Every pastor in this list gets a card on the Leadership page, under their
// category. Selecting a card opens their profile.
//
// Zonal pastors are NOT listed here: they come from the zones in
// ./parishes.ts (name, zone and photo), so they are kept in one place.
//
// TO ADD A PASTOR:
//   - copy the example at the bottom of this file into the list
//   - put their photos in the /public folder
//   - fill in the fields. Every field after `category` is optional except
//     `image`, so leave out anything you do not have yet.
//   - `id` must be unique: lowercase words joined with dashes.
// =============================================================================

export type PastorCategory = "headquarters" | "zonal";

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

export const categoryLabels: Record<PastorCategory, string> = {
  headquarters: "Headquarters",
  zonal: "Zonal pastors",
};

export const categoryIntro: Record<PastorCategory, string> = {
  headquarters: "Pastoral leadership at The Praise Parish, Lagos Province 132 headquarters.",
  zonal: "Pastors overseeing the zones of Lagos Province 132.",
};

export const pastors: Pastor[] = [
  {
    id: "sina-and-peace-alabi",
    name: "Pastor Sina Alabi",
    known: "P.S",
    spouse: "Pastor Mrs. Peace Alabi",
    role: "Pastor in charge of province, LP132",
    category: "headquarters",
    parish: "RCCG The Praise Parish",
    location: "Ora Estate, Epe",
    image: "/mpps.jpg",
    imagePosition: "center 25%",
    photos: [
      { src: "/pastors/sina-alabi.jpg", caption: "Pastor Sina Alabi" },
      { src: "/mp1.jpg", caption: "Pastor Mrs. Peace Alabi" },
    ],
    bio: [
      "Pastor Sina Alabi, known around the parish as P.S, leads The Praise Parish and teaches God's Word. He has more than 15 years in ministry, and a heart for people who do not yet know Christ.",
      "Pastor Mrs. Peace Alabi serves alongside him as associate pastor, through pastoral care, counselling and ministry to women.",
    ],
    focus: ["Teaching", "Evangelism", "Pastoral care", "Counselling", "Women's ministry"],
  },
  {
    id: "gbenga-oyewole",
    name: "Pastor Gbenga Oyewole",
    role: "APICP Admin, LP132",
    category: "headquarters",
    parish: "Lagos Province 132",
    image: "/pastors/gbenga-oyewole.jpg",
    imagePosition: "center 15%",
    bio: [
      "Pastor Gbenga Oyewole serves Lagos Province 132 as Assistant Pastor in Charge of Province (Admin).",
    ],
  },

  // Example: copy this block, remove the // marks and fill it in.
  // {
  //   id: "firstname-lastname",
  //   name: "Pastor Firstname Lastname",
  //   spouse: "Pastor Mrs. Firstname Lastname",
  //   role: "Parish pastor",
  //   category: "headquarters",
  //   parish: "RCCG Name of Parish",
  //   location: "Area, Epe",
  //   years: "Since 2018",
  //   image: "/photo-of-couple.jpg",
  //   bio: ["A sentence or two about them."],
  //   focus: ["Youth", "Prayer"],
  //   phone: "+234 800 000 0000",
  // },
];
