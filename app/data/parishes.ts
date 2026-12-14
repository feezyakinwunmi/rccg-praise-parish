// =============================================================================
// CHURCHES OF LAGOS PROVINCE 132
// -----------------------------------------------------------------------------
// The Praise Parish is the headquarters of RCCG Lagos Province 132. The
// province is split into ZONES, and each zone has PARISHES under it. Inside a
// zone, one parish is the zonal headquarters and some are area headquarters.
//
// In the code a zone is called an "area" (`areas`, `areaId`): the site shows
// it as "Zone 1", "Zone 2" and so on.
//
// Source: "LP132 WEBSITE REQUEST.xlsx" from the province office.
//
// This one file drives:
//   - the Churches page (/churches): every zone as a section, with its
//     parishes listed underneath
//
// TO ADD A ZONE
//   Copy an entry in `areas` and change it. `id` must be unique: lowercase
//   words joined with dashes, e.g. "zone-10". Zones appear in the order listed.
//   `hqParishId` is the id of the zonal headquarters parish.
//
// ZONAL PASTOR PHOTOS (Leadership page, "Zonal pastors")
//   Put the photo in /public/pastors, e.g. /public/pastors/zone-1.jpg, and set
//   `pastorImage: "/pastors/zone-1.jpg"` on that zone below.
//
// TO ADD A PARISH
//   Copy an entry in `parishes`, set `areaId` to the zone it belongs to,
//   and fill in what you have. Only `id` and `name` are required; everything
//   else is optional and simply hidden when left out. Set `areaHq: true` on
//   an area headquarters. `id` must be unique.
//
// PHOTOS
//   Put the photo in /public/parishes and set `image: "/parishes/<id>.jpg"`.
//   A parish without a photo gets a branded navy-and-plum header instead.
//
// THEIR OWN WEBSITE
//   If a parish has its own site, set `website: "https://..."` and a
//   "Website" button appears on its card.
//
// `sample: true` marks a placeholder entry and shows a "Sample" badge.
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
  /** e.g. "Zone 1" */
  name: string;
  /** The zone's name, e.g. "House of Prayer Zone" */
  label?: string;
  /** Zonal pastor */
  pastor?: string;
  /** Zonal pastor's photo for the Leadership page, e.g. "/pastors/zone-1.jpg".
   *  Without one, the card shows the pastor's initials. */
  pastorImage?: string;
  /** Which part of the photo to keep in view, e.g. "center 20%" */
  pastorImagePosition?: string;
  /** id of the parish that serves as the zonal headquarters */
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
  /** Which zone it belongs to. Leave out only for the province headquarters. */
  areaId?: string;
  /** True for an area headquarters inside its zone */
  areaHq?: boolean;
  /** True only for The Praise Parish */
  isProvinceHq?: boolean;
  /** e.g. "Pastor and Pastor Mrs. Name" */
  pastor?: string;
  /** Short street address, e.g. "12 Church Street, Epe" */
  address?: string;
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
  about?: string[];
  services?: ParishService[];
  phone?: string;
  email?: string;
  /** The parish's own website, if it has one */
  website?: string;
  /** Placeholder entry: remove once real details are in */
  sample?: boolean;
}

// -----------------------------------------------------------------------------
// ZONES
// -----------------------------------------------------------------------------
export const areas: Area[] = [
  {
    id: "zone-1",
    name: "Zone 1",
    label: "House of Prayer Zone",
    pastor: "Pastor Ekene Denis Jonah",
    hqParishId: "house-of-prayer",
  },
  {
    id: "zone-2",
    name: "Zone 2",
    label: "Pentecost Zone",
    pastor: "Pastor Omonojo Solomon",
    hqParishId: "pentecost-assembly",
  },
  {
    id: "zone-3",
    name: "Zone 3",
    label: "Army of Light Zone",
    pastor: "Pastor Adebanjo Adeyemi",
    hqParishId: "army-of-light",
  },
  {
    id: "zone-4",
    name: "Zone 4",
    label: "Grace Tabernacle Zone",
    pastor: "Pastor Adeuji Clement Omotoso",
    hqParishId: "grace-tabernacle",
  },
  {
    id: "zone-5",
    name: "Zone 5",
    label: "Power House Zone",
    pastor: "Pastor Kikelomo Akinsanya",
    pastorImage: "/pastors/zone-5.jpg",
    hqParishId: "power-house",
  },
  {
    id: "zone-6",
    name: "Zone 6",
    label: "Rock City Zone",
    pastor: "Pastor Yemi Ajisafe",
    pastorImage: "/pastors/zone-6.jpg",
    hqParishId: "rock-city",
  },
  {
    id: "zone-7",
    name: "Zone 7",
    label: "Salvation Centre Zone",
    pastor: "Pastor John Sorkpor",
    pastorImage: "/pastors/zone-7.jpg",
    hqParishId: "salvation-centre",
  },
  {
    id: "zone-8",
    name: "Zone 8",
    label: "Key of David Zone",
    pastor: "Pastor Samuel Sogbola",
    pastorImage: "/pastors/zone-8.jpg",
    hqParishId: "key-of-david",
  },
  {
    id: "zone-9",
    name: "Zone 9",
    label: "Lord's Chapel Zone",
    pastor: "Pastor Adesuyi Kayode",
    hqParishId: "lords-chapel",
  },
];

// -----------------------------------------------------------------------------
// PARISHES
// The first entry is the province headquarters (real details).
// -----------------------------------------------------------------------------

export const parishes: Parish[] = [
  // ---------------------------------------------------------------------------
  // PROVINCE HEADQUARTERS
  // ---------------------------------------------------------------------------
  {
    id: "the-praise-parish",
    name: "RCCG The Praise Parish",
    isProvinceHq: true,
    pastor: "Pastor Sina Alabi and Pastor Mrs. Peace Alabi",
    address: "Ora Estate, Mojoda, Epe, Lagos State",
    mapsUrl: "https://maps.google.com/?q=Ora+Estate+Epe+Lagos+Nigeria",
    established: "1999",
    image: "/epe6.jpg",
    tagline: "Lagos Province 132 headquarters. The Favoured Family.",
    about: [
      "The Praise Parish is the headquarters of RCCG Lagos Province 132, meeting in Ora Estate, Mojoda, Epe.",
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
    phone: "0708 947 0361",
    email: "rccgthepraiseparishepe@gmail.com",
  },

  // ---------------------------------------------------------------------------
  // ZONE 1: HOUSE OF PRAYER ZONE
  // ---------------------------------------------------------------------------
  { id: "house-of-prayer", name: "RCCG House of Prayer", areaId: "zone-1", pastor: "Pastor Ekene Denis Jonah", address: "Opposite Community Primary School, Orugbo Town, Epe, Lagos", phone: "0813 753 5094" },
  { id: "reigning-king", name: "RCCG Reigning King", areaId: "zone-1", pastor: "Brother Adekunle Omojola", areaHq: true, address: "11, Ago-Hausa, Agbowa, Ikosi Road, Epe", phone: "0814 373 3726" },
  { id: "temple-of-praise", name: "RCCG Temple of Praise", areaId: "zone-1", pastor: "Assistant Pastor Adelaja Peter Prince" },
  { id: "chapel-of-grace-and-mercy", name: "RCCG Chapel of Grace and Mercy", areaId: "zone-1", pastor: "Brother Stephen Igbekele Ogungbure" },
  { id: "army-of-life", name: "RCCG Army of Life", areaId: "zone-1", pastor: "Brother Soji Otutuloro" },
  { id: "double-portion", name: "RCCG Double Portion", areaId: "zone-1", pastor: "Adeyemi Luke Idowu" },

  // ---------------------------------------------------------------------------
  // ZONE 2: PENTECOST ZONE
  // ---------------------------------------------------------------------------
  { id: "pentecost-assembly", name: "RCCG Pentecost Assembly", areaId: "zone-2", pastor: "Pastor Omonojo Solomon", address: "24, Sansaliyu Street, Iraye, Epe", phone: "0805 222 2493" },
  { id: "peniel-life", name: "RCCG Peniel Life", areaId: "zone-2", pastor: "Pastor Ishola Olubunmi Josiah", areaHq: true, address: "S.O. Olaide Close, off Apeja Road, Odo-Egiri, Epe, Lagos State", phone: "0703 320 1738" },
  { id: "christ-church", name: "RCCG Christ Church", areaId: "zone-2", pastor: "Assistant Pastor Oludipe Oladele", areaHq: true, address: "Ajayi Street, Opposite Pobuna Secondary School, Poka, Epe", phone: "0802 839 8486" },
  { id: "alpha", name: "RCCG Alpha", areaId: "zone-2", pastor: "Bowale Ademola" },
  { id: "heavens-gate", name: "RCCG Heavens Gate", areaId: "zone-2", pastor: "Deacon Ala Olamide James" },
  { id: "lion-of-judah", name: "RCCG Lion of Judah", areaId: "zone-2", pastor: "Assistant Pastor Ayodele Babalola" },
  { id: "everlasting-light", name: "RCCG Everlasting Light", areaId: "zone-2", pastor: "Brother Ayanbode Ezekiel" },
  { id: "god-of-grace", name: "RCCG God of Grace", areaId: "zone-2", pastor: "Brother Opayinkab Olawale Joseph" },
  { id: "place-of-his-presence", name: "RCCG Place of His Presence", areaId: "zone-2", pastor: "Deacon Ayeyemi Abayomi Adeola" },

  // ---------------------------------------------------------------------------
  // ZONE 3: ARMY OF LIGHT ZONE
  // ---------------------------------------------------------------------------
  { id: "army-of-light", name: "RCCG Army of Light", areaId: "zone-3", pastor: "Pastor Adebanjo Adeyemi", address: "Adelakun St, Iraye, Epe", phone: "0805 662 9306" },
  { id: "glorious-people-assembly", name: "RCCG Glorious People Assembly", areaId: "zone-3", pastor: "Pastor Eniolorunda Ajayiolaleye", areaHq: true, address: "Ikorodu–Itoikin Road, behind Iya 70s House, Itoikin, Epe", phone: "0802 820 3626" },
  { id: "redemption", name: "RCCG Redemption", areaId: "zone-3", pastor: "Pastor Darwin Jude Tunde Animashaun", areaHq: true, address: "Odo-Ayandelu Better Life Street, Ota Road", phone: "0806 672 8744" },
  { id: "beulah", name: "RCCG Beulah", areaId: "zone-3", pastor: "Deacon Olarewaju John Oluwafemi" },
  { id: "divine-favour", name: "RCCG Divine Favour", areaId: "zone-3", pastor: "Assistant Pastor Kamaru Akintayo Akinyoyenu" },
  { id: "divine-grace", name: "RCCG Divine Grace", areaId: "zone-3", pastor: "Oduntan Bamidele Temitayo" },
  { id: "gods-tabernacle", name: "RCCG God's Tabernacle", areaId: "zone-3", pastor: "Brother Adedokun Ezekiel" },
  { id: "gods-wonderland", name: "RCCG God's Wonderland", areaId: "zone-3", pastor: "Brother Babajide Joseph Olanrewaju" },
  { id: "latter-rain", name: "RCCG Latter Rain", areaId: "zone-3", pastor: "Deacon George Emmanuel" },
  { id: "redemption-hall", name: "RCCG Redemption Hall", areaId: "zone-3", pastor: "Assistant Pastor Obarisiagbon Monday" },
  { id: "resurrection", name: "RCCG Resurrection", areaId: "zone-3", pastor: "Solomon Enajite Igben" },
  { id: "transfiguration", name: "RCCG Transfiguration", areaId: "zone-3", pastor: "Deacon Bakare Adelaja" },

  // ---------------------------------------------------------------------------
  // ZONE 4: GRACE TABERNACLE ZONE
  // ---------------------------------------------------------------------------
  { id: "grace-tabernacle", name: "RCCG Grace Tabernacle", areaId: "zone-4", pastor: "Pastor Adeuji Clement Omotoso", address: "15, Sir Michael Otedola Avenue, Iragunshin, Eredo, Epe", phone: "0803 854 1740" },
  { id: "winner", name: "RCCG Winner", areaId: "zone-4", pastor: "Deacon Lala John Ademuyiwa", areaHq: true, address: "Lagos–Epe Road, Ketu, Epe", phone: "0802 381 1022" },
  { id: "resurrection-power", name: "RCCG Resurrection Power", areaId: "zone-4", pastor: "Assistant Pastor Omojuwa A Japheth", areaHq: true, address: "Beside Old Police Station, Ibefun", phone: "0803 698 5124" },
  { id: "in-his-presence", name: "RCCG In His Presence", areaId: "zone-4", pastor: "Brother Paul Balogun" },
  { id: "rehoboth", name: "RCCG Rehoboth", areaId: "zone-4", pastor: "Deacon Ayodele David Salaam" },
  { id: "glorious-throne", name: "RCCG Glorious Throne", areaId: "zone-4", pastor: "Matthew Adesola Ogungbe" },
  { id: "city-of-refuge", name: "RCCG City of Refuge", areaId: "zone-4", pastor: "Deacon Friday Chukwudi John" },
  { id: "thanksgiving", name: "RCCG Thanksgiving", areaId: "zone-4", pastor: "Assistant Pastor Olushola Fashuwape" },
  { id: "fountain-of-life", name: "RCCG Fountain of Life", areaId: "zone-4", pastor: "Deacon Nweke Pius Afam" },
  { id: "light-house", name: "RCCG Light House", areaId: "zone-4", pastor: "Brother David Jonathan" },
  { id: "daystar", name: "RCCG Daystar", areaId: "zone-4", pastor: "Brother Kalu Victor" },

  // ---------------------------------------------------------------------------
  // ZONE 5: POWER HOUSE ZONE
  // ---------------------------------------------------------------------------
  { id: "power-house", name: "RCCG Power House", areaId: "zone-5", pastor: "Pastor Kikelomo Akinsanya", address: "Opposite Enyo Filling Station, Itamarun, Epe", phone: "0802 640 8766" },
  { id: "all-sufficient", name: "RCCG All Sufficient", areaId: "zone-5", pastor: "Assistant Pastor Ogunjuwon Olumuyiwa", areaHq: true, address: "64, Ekundayo Street, Opposite Ogunmodede College, Papa, Epe, Lagos", phone: "0706 202 2021" },
  { id: "the-oasis-abuja", name: "RCCG The Oasis, Abuja", areaId: "zone-5", pastor: "Assistant Pastor Peter Abraham", areaHq: true, address: "Plot 2175 Cape Town Street, Newton Park Hotel, Wuse Zone 4, Abuja", phone: "0706 927 4000" },
  { id: "jesus-house", name: "RCCG Jesus House", areaId: "zone-5", pastor: "Pastor Adeola Oliyide", areaHq: true, address: "Yemco Shopping Plaza, old Ijebu-Ode Garage, beside the maternity centre, Epe, Lagos State", phone: "0813 643 6806" },
  { id: "mercyland", name: "RCCG Mercyland", areaId: "zone-5", pastor: "Deaconess Ekemu Rosemary" },
  { id: "new-life-assembly", name: "RCCG New Life Assembly", areaId: "zone-5", pastor: "Feyijimi Alaba Ernest" },
  { id: "the-unstoppable", name: "RCCG The Unstoppable", areaId: "zone-5", pastor: "Peter Manasseh" },
  { id: "blessed", name: "RCCG Blessed", areaId: "zone-5", pastor: "Deacon Chijioke Ahamba" },
  { id: "liberty-chapel", name: "RCCG Liberty Chapel", areaId: "zone-5", pastor: "Assistant Pastor Onwurah Samuel" },

  // ---------------------------------------------------------------------------
  // ZONE 6: ROCK CITY ZONE
  // ---------------------------------------------------------------------------
  { id: "rock-city", name: "RCCG Rock City", areaId: "zone-6", pastor: "Pastor Yemi Ajisafe", address: "Eaglesworld Schools, Eaglesworld Close opposite Fara Park Estate, Lekki-Epe Expressway, Lagos", phone: "0802 588 7799" },
  { id: "beautiful-gate", name: "RCCG Beautiful Gate", areaId: "zone-6", pastor: "Deacon Adefioye Adeyinka", areaHq: true, address: "Malete Alafia, Lekki Epe Expressway, Ibeju-Lekki LGA, Lagos", phone: "0802 814 1317" },
  { id: "city-grace", name: "RCCG City Grace", areaId: "zone-6", pastor: "Brother James Dare Baye Kusi" },
  { id: "house-of-david", name: "RCCG House of David", areaId: "zone-6", pastor: "Gabriel Ogbaje" },
  { id: "new-covenant-life-assembly", name: "RCCG New Covenant Life Assembly", areaId: "zone-6", pastor: "Pastor Olaoluwa Yerokun" },
  { id: "tabernacle-of-grace", name: "RCCG Tabernacle of Grace", areaId: "zone-6", pastor: "Deacon Uzogara Emmanuel Onyemaechi" },
  { id: "throne-of-glory", name: "RCCG Throne of Glory", areaId: "zone-6", pastor: "Deacon Gideon Olusoji" },

  // ---------------------------------------------------------------------------
  // ZONE 7: SALVATION CENTRE ZONE
  // ---------------------------------------------------------------------------
  { id: "salvation-centre", name: "RCCG Salvation Centre", areaId: "zone-7", pastor: "Pastor John Sorkpor", address: "A Drive, Divine Estate, Bogije, Lekki-Epe Expressway, Ibeju-Lekki", phone: "0806 162 7824" },
  { id: "joshua-generation", name: "RCCG Joshua Generation", areaId: "zone-7", pastor: "Pastor Pere Possibi", areaHq: true, address: "Poka, Epe, Lagos State", phone: "0802 850 8306" },
  { id: "gate-of-zion", name: "RCCG Gate of Zion", areaId: "zone-7", pastor: "Assistant Pastor Iwaloye Bamidele", areaHq: true, address: "136, Sagamu Road, Ikorodu", phone: "0805 970 8733" },
  { id: "upper-room", name: "RCCG Upper Room", areaId: "zone-7", pastor: "Brother Somefun Bidemi" },
  { id: "rock-of-ages", name: "RCCG Rock of Ages", areaId: "zone-7", pastor: "Deacon Oyekunle Simeon" },
  { id: "overflow-assembly", name: "RCCG Overflow Assembly", areaId: "zone-7", pastor: "Deacon Osunyingbo Adeyinka Oluwaseun" },
  { id: "gods-favour", name: "RCCG God's Favour", areaId: "zone-7", pastor: "Deacon Mayowa Adeleye" },
  { id: "house-of-his-glory", name: "RCCG House of His Glory", areaId: "zone-7", pastor: "Deacon Bright Ubi" },
  { id: "living-water", name: "RCCG Living Water", areaId: "zone-7", pastor: "Assistant Pastor Enwan Godwin" },
  { id: "altar-flow", name: "RCCG Altar Flow", areaId: "zone-7", pastor: "Assistant Pastor Toyin Okeke" },

  // ---------------------------------------------------------------------------
  // ZONE 8: KEY OF DAVID ZONE
  // ---------------------------------------------------------------------------
  { id: "key-of-david", name: "RCCG Key of David", areaId: "zone-8", pastor: "Pastor Samuel Sogbola", address: "155 Aluwe Bus Stop, Badore", phone: "0809 582 9577" },
  { id: "house-of-praise", name: "RCCG House of Praise", areaId: "zone-8", pastor: "Owolabi Segun", areaHq: true, address: "Abijo GRA, Dog Bus Stop", phone: "0803 584 0324" },
  { id: "city-of-zoe", name: "RCCG City of Zoe", areaId: "zone-8", pastor: "Brother Funarere Odu" },
  { id: "root-of-david", name: "RCCG Root of David", areaId: "zone-8", pastor: "Brother Efosa Aigbe" },
  { id: "fountain-of-grace", name: "RCCG Fountain of Grace", areaId: "zone-8", pastor: "Brother John Emmanuel" },
  { id: "throne-of-god", name: "RCCG Throne of God", areaId: "zone-8", pastor: "Brother Jenfa Paul Olumayowa" },

  // ---------------------------------------------------------------------------
  // ZONE 9: LORD'S CHAPEL ZONE
  // ---------------------------------------------------------------------------
  { id: "lords-chapel", name: "RCCG Lord's Chapel", areaId: "zone-9", pastor: "Pastor Adesuyi Kayode", address: "Ijebu-Ode–Ikorodu Road, beside Home of Grace Orphanage, adjacent NNPC Filling Station, Mosafejo, Agbowa", phone: "0806 246 8145" },
  { id: "living-stone", name: "RCCG Living Stone", areaId: "zone-9", pastor: "Pastor Duduyemi Oladejo", areaHq: true, address: "Owolabi Giwa Street, opposite Police Barracks, Oke-Oyinbo, Epe", phone: "0802 392 0152" },
  { id: "good-shepherd", name: "RCCG Good Shepherd", areaId: "zone-9", pastor: "Oni Olugbenga" },
  { id: "new-generation", name: "RCCG New Generation", areaId: "zone-9", pastor: "Assistant Pastor Isiakpere Boyeagwa Jeremiah" },
  { id: "new-life-model", name: "RCCG New Life Model", areaId: "zone-9", pastor: "Assistant Pastor Ayubah Roland" },
  { id: "bread-of-life", name: "RCCG Bread of Life", areaId: "zone-9", pastor: "Deacon Adesanmi Oyeleye" },
  { id: "king-of-glory", name: "RCCG King of Glory", areaId: "zone-9", pastor: "Brother Ojo Emmanuel" },
];

// -----------------------------------------------------------------------------
// HELPERS used by the pages. Nothing to edit below this line.
// -----------------------------------------------------------------------------

/** The province headquarters parish (The Praise Parish). */
export const provinceHq = parishes.find((p) => p.isProvinceHq)!;

/** Finds one zone by id. */
export function getArea(id?: string): Area | undefined {
  return id ? areas.find((a) => a.id === id) : undefined;
}

/** Every parish in a zone: zonal HQ first, then area HQs, then the rest. */
export function parishesInArea(area: Area): Parish[] {
  const rank = (p: Parish) => (p.id === area.hqParishId ? 0 : p.areaHq ? 1 : 2);
  return parishes.filter((p) => p.areaId === area.id).sort((a, b) => rank(a) - rank(b));
}

/** True when this parish is the headquarters of its zone. */
export function isZonalHq(parish: Parish): boolean {
  return areas.some((a) => a.hqParishId === parish.id);
}

/** "Zonal HQ", "Area HQ" or nothing: the badge shown on cards and pages. */
export function hqBadge(parish: Parish): string | undefined {
  if (isZonalHq(parish)) return "Zonal HQ";
  if (parish.areaHq) return "Area HQ";
  return undefined;
}

/** Google Maps link: the one given, or one built from the address. None without an address. */
export function parishMapsUrl(parish: Parish): string | undefined {
  if (parish.mapsUrl) return parish.mapsUrl;
  if (!parish.address) return undefined;
  return `https://maps.google.com/?q=${encodeURIComponent(`${parish.name}, ${parish.address}`)}`;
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
