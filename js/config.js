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
     Keep true while unconfirmed content is being reviewed with the client. */
  draftMode: false,

  /* ----- Pricing -----
     Currency is confirmed as KES. Add a period only when the client confirms it. */
  pricing: {
    currency: "KES",
    period: ""
  },

  /* ----- Hero photograph -----
     Use an approved fleet photo or clearly identified model-reference image.
     Leave "" to show the drawn artwork. */
  heroImage: "hero.jpg",
  heroImageAlt: "Illustrative Range Rover image",

  /* ----- Legal pages -----
     Set to true only after the business has approved the Privacy Policy and Terms. */
  legalReviewed: false,

  /* ----- Services -----
     Keep unconfirmed services hidden until the client verifies them. */
  services: [
    { title: "Self-drive car hire", text: "Hire a vehicle and drive it yourself.", confirmed: false },
    { title: "Chauffeur-driven hire", text: "Travel with a driver provided with the vehicle.", confirmed: false },
    { title: "Airport transfers", text: "Transport to or from the airport.", confirmed: false },
    { title: "Corporate transport", text: "Vehicles for business travel and company guests.", confirmed: false },
    { title: "Wedding transport", text: "Cars for the couple, family and wedding party.", confirmed: false },
    { title: "Special occasions", text: "Vehicles for events and celebrations.", confirmed: false },
    { title: "Long-term vehicle hire", text: "Hire arrangements over an extended period.", confirmed: false }
  ]
};
