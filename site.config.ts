/**
 * =============================================================================
 *  WEDDING INVITATION — SITE CONFIG
 * =============================================================================
 *  This is the ONLY file you need to edit to customise the invitation.
 *  Change any text, image path, link or date below and the whole site updates.
 *
 *  IMAGES:
 *   - All images live in /public/assets/.  Reference them as "/assets/<file>".
 *   - To pull the exact images/video from the original site, run:
 *         npm run fetch-assets
 *     (downloads everything into /public/assets automatically).
 *   - To use your own, just drop files into /public/assets and update the paths.
 * =============================================================================
 */

export const siteConfig = {
  /* ---------- Browser tab / social sharing ---------- */
  meta: {
    title: "Dheeraj & Mansi — Our Forever Begins Together",
    description:
      "Celebrate the wedding of Dheeraj & Mansi — 9th January, 2027, Kottayam, Kerala.",
    // OG-specific overrides (used for WhatsApp / iMessage / social previews)
    ogTitle: "You're Invited 💍 Dheeraj & Mansi's Wedding",
    ogDescription:
      "Join us as we celebrate the wedding of Dheeraj & Mansi — 26th–27th January, 2026 · The Palmira Green Resort, Gwalior.",
    ogImage: "/assets/og-image.jpg",
    siteName: "Dheeraj & Mansi",
  },

  /* ---------- Global identity ---------- */
  couple: {
    // Used in the big script heading on the hero (rendered as one word).
    scriptName: "Dheeraj Weds Mansi",
    monogramText: "D&M",
    monogramImageGanesh: "/assets/ganesh.webp",
    monogramImage: "/assets/monogram.png",
    initials: "D | M",
  },

  /* ---------- Background music ---------- */
  music: {
    enabled: true,
    src: "/assets/bg-music.mp3",
    loop: true,
    // Starts automatically on the first user interaction (tap/click)
    autoplay: true,
  },

  /* ---------- Envelope intro overlay ---------- */
  intro: {
    enabled: true,
    video: "/assets/envelope-intro.mp4",
    poster: "/assets/hero-bg.webp",
    tapLabel: "TAP TO OPEN",
  },

  /* ---------- Hero ---------- */
  hero: {
    backgroundImage: "/assets/hero-bg.webp",
    kicker: "WE ARE GETTING MARRIED",
    saveTheDate: "SAVE THE DATE",
    dateLine: "26th–27th January, 2026",
    location: "The Palmira Green Resort, Gwalior",
  },

  /* ---------- Countdown ---------- */
  countdown: {
    // ISO date/time of the wedding (local). Drives the live countdown.
    targetDate: "2027-01-27T21:00:00+05:30",
    heading: "THE COUNTDOWN BEGINS",
    footnote: "Until our forever begins",
    thankYou: "This day is even more special with my lovely Bua <strong>Sapna Lakhwani</strong> & <strong>Pappan</strong> Jijaji and sweet sister <strong>Dishani Makhija</strong> & <strong>Nitesh</strong> Jijaji",
    thankYou1: "Awaiting your presence<br /><strong>Sanya</strong> & <strong>Vanshi</strong><br /><strong>Mahir</strong> & <strong>Jeet</strong><br /><strong>Oshan</strong>",
    familyNames: "Lakhwani Parivaar, Karda Parivaar, Puruswani Parivaar, Mirchandani Parivaar, Choudhary Parivaar, Sewani Parivaar, Hariyani Parivaar & Kuldeep Parivaar"
  },

  /* ---------- Families ---------- */
  families: {
    backgroundImage: "/assets/families-bg.webp",
    tagline: "Two families. One promise.",
    heading: "Introducing the families",
    closing: ["Raised with love,", "united by destiny,", "together forever"],
    groom: {
      name: "Dheeraj",
      relationLabel: "S/o",
      relationLabel1: "With Special Blessings of",
      parents: "Mr. Anil & Late. Mrs. Roma Puruswani",
      parents1: "Mr. Ishwar Lal Nagrani & Mrs. Meena Nagrani",
      siblingLabel: "",
      siblings: ["Mr.Jitendra Puruswani", "Mrs. Veena Puruswani"],
    },
    bride: {
      name: "Mansi",
      relationLabel: "D/o",
      parents: "Late. Mr. Satish Batra & Mrs. Kajal Batra",
      siblingLabel: "Blessings from Heaven",
      siblings: ["Lt. Shri Bhagwandas", "Lt. Shrimati Maya Devi Batra Ji"],
    },
  },

  /* ---------- Our Story ---------- */
  story: {
    backgroundImage: "/assets/story-bg.webp",
    heading: "OUR STORY",
    intro: "Some chapters are written by destiny.",
    quote: "From that first conversation to a lifetime of adventures",
    // Gallery images (any number). caption shows as alt + optional overlay.
    gallery: [
      { src: "/assets/story-1.webp", caption: "Every journey led us here" },
      { src: "/assets/story-2.webp", caption: "From craziness to forever" },
      { src: "/assets/story-3.webp", caption: "We wrote our story." },
      { src: "/assets/story-4.webp", caption: "One trip at a time" },
      { src: "/assets/story-5.webp", caption: "Surprise Birthday Bash became a ritual" },
      { src: "/assets/story-6.webp", caption: "Doing everything felt special together" },
      { src: "/assets/story-7.webp", caption: "Our best adventure begins now" },
    ],
  },

  /* ---------- Schedule of events (overview + cards) ---------- */
  schedule: {
    backgroundImage: "/assets/schedule-bg.webp",
    heading: "SCHEDULE OF EVENTS",
    subheading: "A CELEBRATION OF TRADITION, LOVE & FAMILY",
    // Each card is a pre-designed image from the original deck.
    cards: [
      { image: "/assets/haldi.webp", title: "Haldi" },
      { image: "/assets/cocktail.webp", title: "Sangeet" },
      { image: "/assets/baraat.webp", title: "Baraat" },
      { image: "/assets/phere.webp", title: "Phere" }
    ],
  },

  /* ---------- Wedding ceremony ---------- */
  wedding: {
    backgroundImage: "/assets/wedding-bg.webp",
    contentImage: "/assets/wedding-content.webp",
    eyebrow: "SCHEDULE OF EVENTS",
    subheading: "A CELEBRATION OF LOVE, FAITH & FOREVER",
    dateLabel: "26th–27th January, 2026",
    title: "Wedding",
    time: "3:00 PM",
    venueLabel: "Venue:",
    venueName: "The Palmira Green Resort, Gwalior",
    venueMapUrl: "https://maps.app.goo.gl/KX492RCPAwDn5YcF7",
    verse: ["Therefore what God has joined together,", "let no one separate."],
    verseRef: "MATTHEW 19:6",
  },

  /* ---------- Reception ---------- */
  reception: {
    backgroundImage: "/assets/reception-bg.webp",
    contentImage: "/assets/reception-content.webp",
    eyebrow: "SCHEDULE OF EVENTS",
    subheading: "A CELEBRATION OF LOVE, FAITH & FOREVER",
  },

  /* ---------- RSVP ---------- */
  rsvp: {
    backgroundImage: "/assets/rsvp-bg.webp",
    shapeImage: "/assets/rsvp-shape.webp",
    heading: "RSVP",
    nameLabel: "FULL NAME",
    namePlaceholder: "Your name",
    attendingQuestion: "WILL YOU BE ATTENDING?",
    acceptLabel: "Joyfully Accept",
    declineLabel: "Regretfully Decline",
    submitLabel: "SEND RSVP",
    // Shown after a (client-only) submit. No data leaves the browser.
    successMessage: "Thank you! Your response has been noted with love.",
    footer: "Celebrate this new chapter with us.",
    directionsLabel: "GET DIRECTIONS",
    jmdDirectionsUrl: "https://maps.app.goo.gl/KX492RCPAwDn5YcF7",
  },
} as const;

export type SiteConfig = typeof siteConfig;
