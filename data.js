/* ============================================================
   data.js — THE ONE FILE YOU EDIT EVERY YEAR
   Everything on the site renders from this object.
   Anything marked EDIT ME is waiting on the Commissioner.
   ============================================================ */

const NUG = {
  title: "SHE NUG ON MY BEERS",
  tagline: "The Annual Invitational of Competitive Nuggetry — est. 2024",

  // Shown on the password screen. Change it if you change the password.
  hint: "hint: the lifestyle we chose. seven letters, lowercase.",

  // When you go live: paste the YouTube video ID of your UNLISTED
  // live stream here (the part after v= in the URL). Leave "" for OFF AIR.
  streamId: "",

  nextEvent: {
    title: "NUG II: PT 2",
    date: "2026 · date TBA",
    blurb:
      "??? teams enter. One livestream. 100 nuggets. 12 beers. " +
      "The shark, regrettably, cannot attend. Its gaze transcends venue.",
  },

  // Commissioner lineage. Add a row when the crown is passed.
  commissioners: [
    { years: "2024–present", name: "EDIT ME — the Founding Commissioner" },
  ],

  // All-time house records. Replace values as history is made.
  houseRecords: [
    { label: "Fastest known finish", value: "EDIT ME — e.g. 41:26, Team Name (2025)" },
    { label: "Largest field", value: "8 competitors (2025)" },
    { label: "Most upsetting vessel", value: "EDIT ME — the blender is the favorite" },
    { label: "Most dignified performance", value: "vacant, presumably forever" },
  ],

  years: [
    {
      year: 2024,
      numeral: "I",
      field: "4 competitors (2 teams), assorted witnesses",
      champs: "EDIT ME & EDIT ME",
      time: "??:??",
      notes: "The founding. Four brave souls, one shark statue, one blender, zero precedent.",
      // The founding four.
      roster: ["James Roth", "Aidan Ruggles", "Oliver Breese", "Ben Orton"],
      fallen: [
        // { name: "EDIT ME", cause: "the 87th nugget" },
      ],
      photos: [
        { file: "y1-01.jpg", caption: "Year one: the calm before." },
        { file: "y1-02.jpg", caption: "The founding arsenal." },
        { file: "y1-03.jpg", caption: "The big glass claims its first soul. The shark bears witness." },
        { file: "y1-04.jpg", caption: "Aftermath, with three survivors (nuggets)." },
      ],
    },
    {
      year: 2025,
      numeral: "II",
      field: "8 competitors (4 teams), assorted witnesses",
      champs: "EDIT ME & EDIT ME",
      time: "??:??",
      notes:
        "June 14, 2025. The field doubled. The blender returned. " +
        "The Commission does not endorse the blender. The Commission cannot stop the blender.",
      roster: ["EDIT ME × 8 — list the field here"],
      fallen: [
        // { name: "EDIT ME", cause: "beer eight" },
      ],
      video: {
        file: "nug-tape.mp4",
        caption: "THE NUG TAPE — 13 seconds of found footage.",
      },
      photos: [
        { file: "y2-01.jpg", caption: "The arsenal, portioned to regulation." },
        { file: "y2-02.jpg", caption: "The field, assembled." },
        { file: "y2-03.jpg", caption: "Full spread." },
        { file: "y2-04.jpg", caption: "Quality control." },
        { file: "y2-05.jpg", caption: "The table, moments before history." },
        { file: "y2-06.jpg", caption: "Opening ceremonies." },
        { file: "y2-07.jpg", caption: "A man and his mixing bowl." },
        { file: "y2-08.jpg", caption: "" },
        { file: "y2-09.jpg", caption: "Bowl technique, advanced." },
        { file: "y2-10.jpg", caption: "The bowl never lies." },
        { file: "y2-11.jpg", caption: "" },
        { file: "y2-12.jpg", caption: "" },
        { file: "y2-13.jpg", caption: "" },
        { file: "y2-14.jpg", caption: "" },
        { file: "y2-15.jpg", caption: "" },
        { file: "y2-16.jpg", caption: "The big glass makes its rounds." },
        { file: "y2-17.jpg", caption: "" },
        { file: "y2-18.jpg", caption: "The eyes of a competitor." },
        { file: "y2-19.jpg", caption: "The blender heard 'round the world." },
        { file: "y2-20.jpg", caption: "Hydration, loosely defined." },
        { file: "y2-21.jpg", caption: "Foil never forgets." },
        { file: "y2-22.jpg", caption: "" },
        { file: "y2-23.jpg", caption: "Victory lap, assisted." },
        { file: "y2-24.jpg", caption: "Still standing. Barely." },
        { file: "y2-25.jpg", caption: "The survivors." },
        { file: "y2-26.jpg", caption: "See you next year." },
        { file: "y2-27.jpg", caption: "" },
        { file: "y2-28.jpg", caption: "" },
        { file: "y2-29.jpg", caption: "" },
      ],
    },
    {
      year: 2026,
      numeral: "II: PT 2",
      upcoming: true,
      field: "??? — the field reveals itself in time",
      champs: "TBD",
      time: "TBD",
      notes: "Part two approaches.",
      roster: [],
      fallen: [],
      photos: [],
    },
  ],
};
