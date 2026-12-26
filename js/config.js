/* ==========================================================================
   TURBO MILES CARS: SITE SETTINGS
   This is the one file for business details and publishing switches.
   ========================================================================== */
window.SITE = {
  name: "Turbo Miles Cars",

  /* ----- Contact details (used on every page) ----- */
  phoneDisplay: "0742 861 626",
  phoneLink: "+254742861626",
  whatsapp: "254742861626",           // digits only, with country code
  email: "Turbomilescars@gmail.com",

  /* ----- PUBLISHING SWITCH -----
     true  = shows gold "to confirm" notes and unconfirmed content (for you and the client).
     false = hides all of it. SET TO false BEFORE THE SITE GOES LIVE. */
  draftMode: false,

  /* ----- Pricing -----
     Fill in BOTH when the client confirms, e.g. currency: "KSh", period: "per day".
     While either is empty, draft mode shows the figure marked "to be confirmed"
     and the live site shows "Rate on enquiry", so nothing misleading is published. */
  pricing: {
    currency: "",
    period: ""
  },

  /* ----- Hero photograph -----
     Put a wide photo of a real fleet car in images/brand/ and name it here,
     e.g. "hero.jpg". Leave "" to show the drawn artwork. */
  heroImage: "hero.jpg",
  heroImageAlt: "A luxury Range Rover from the Turbo Miles Cars fleet",

  /* ----- Legal pages -----
     Set to true only after the business has approved the Privacy Policy and Terms. */
  legalReviewed: true,

  /* ----- Services -----
     Set confirmed: true once the client says they offer it. */
  services: [
    { title: "Self-drive car hire", text: "Hire a vehicle and drive it yourself.", confirmed: true },
    { title: "Chauffeur-driven hire", text: "Travel with a driver provided with the vehicle.", confirmed: true },
    { title: "Airport transfers", text: "Transport to or from the airport.", confirmed: true },
    { title: "Corporate transport", text: "Vehicles for business travel and company guests.", confirmed: true },
    { title: "Wedding transport", text: "Cars for the couple, family and wedding party.", confirmed: true },
    { title: "Special occasions", text: "Vehicles for events and celebrations.", confirmed: true },
    { title: "Long-term vehicle hire", text: "Hire arrangements over an extended period.", confirmed: true }
  ]
};
