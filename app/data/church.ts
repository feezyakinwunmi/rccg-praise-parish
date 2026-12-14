// =============================================================================
// PARISH DETAILS
// -----------------------------------------------------------------------------
// Every page reads the church's name, address, phone numbers, emails and office
// hours from this one file. Change something here and the header, footer,
// contact page and give page all update together.
// =============================================================================

export const church = {
  // Full name, used in page titles, the footer copyright and the contact card.
  name: "RCCG The Praise Parish",

  // Shorter name for tight spots such as the footer logo.
  shortName: "The Praise Parish",

  // Province line used under the footer logo.
  province: "Lagos Province 132 headquarters",

  // ---------------------------------------------------------------------------
  // HEADER LINES
  // The three lines shown beside the two logos at the top of every page.
  // They are kept here (and not inside Navbar.tsx) so the wording can be
  // changed without touching any layout code.
  // ---------------------------------------------------------------------------
  headerLines: {
    province: "RCCG Lagos Province 132",
    parish: "The Praise Parish LP132 HQ",
    address: "Ora Estate, Mojoda, Epe, Lagos State",
  },

  // Street address, one line per entry. Spelled "Mojoda" to match the
  // parish's own printed flyers.
  address: ["Ora Estate, Mojoda", "Epe, Lagos State"],

  // The lines shown on the "Location" card on the contact page.
  locationLines: ["RCCG The Praise Parish", "LP132 HQ", "Ora Estate, Mojoda, Epe, Lagos"],

  mapsUrl: "https://maps.google.com/?q=Ora+Estate+Epe+Lagos+Nigeria",

  // LP132 province phone line.
  phones: ["0708 947 0361"],

  // `general` is the parish inbox: the contact form, prayer requests, giving
  // questions and join sign-ups all go here. `province` is the LP132 office.
  emails: {
    general: "rccgthepraiseparishepe@gmail.com",
    province: "lagosprovince132@gmail.com",
  },

  // ---------------------------------------------------------------------------
  // OFFICE HOURS
  // One entry per line on the contact page. Day names are written in the
  // plural ("Tuesdays") because the office keeps these hours every week.
  // ---------------------------------------------------------------------------
  officeHours: [{ days: "Tuesdays to Sundays", hours: "9:00 am to 6:00 pm" }],
};
