// Site-wide details. Edit freely.
export const site = {
  name: "Jake Weinberg Photo",
  shortName: "Jake Weinberg",
  url: "https://jakeweinbergphoto.com",
  tagline: "Sports photographer, Summit NJ. Track and field.",
  // Used as the description search engines and link previews show for the home page.
  description:
    "Jake Weinberg is a sports photographer and videographer in Summit, NJ, specializing in track and field, running and athlete-driven brand content for NYC-area brands and media.",
  // Leave empty to hide the phone number everywhere.
  phone: "(908) 666-5312",

  // ── Class portfolio mode (MKTG 235, Fall 2026) ──
  // true: home intro + buttons, Work / About / Contact menu, case studies on
  //       project pages, and experience / education / skills on About.
  // false: back to the regular site. Every project, photo and case study stays
  //        saved in the data files; they just stop showing.
  portfolioMode: true,
  location: "Summit, New Jersey",
  email: "hello@jakeweinberg.com",

  // How many of the newest projects the home page shows.
  homeCount: 6,

  // Home page layout, 1-5 (see src/components/HomeView.tsx).
  // Compare them at /preview/home/1/ ... /preview/home/5/.
  homeStyle: 3 as 1 | 2 | 3 | 4 | 5,

  // One-line introduction and the two buttons under the home page reel.
  homeIntro: "Sports photographer and videographer specializing in track and field, running and athlete-driven brand content. I shoot and write, so clients get photos, video, recaps and social copy from one source.",
  homeCtas: [
    { label: "View my work", href: "/projects/" },
    { label: "Contact me", href: "/contact/" },
  ],

  // Set to true to show Editorial / Commercial tags across the site.
  // Each project then needs a `category` in src/data/projects.ts.
  showCategories: false,

  // Editorial / Commercial / Personal filter tabs on the Projects page.
  // Tabs only appear once projects have a `category`.
  showFilters: false,

  // Projects page layout: "a" cover pinned beside the table,
  // "b" cover follows the cursor. Compare at /preview/a/ and /preview/b/.
  indexStyle: "b" as "a" | "b",

  // Clapper board that claps once when someone opens the site.
  // Plays once per visit; skipped for visitors who turn off motion.
  intro: false, // off for now (2026-10-26); the code stays in src/components/Intro.tsx
  // "small" is a slate about 3 inches across; "full" fills the screen.
  introSize: "full" as "small" | "full",
  // Behind the small slate: "white", "blur" (home page blurred) or "page" (home page as is).
  introBackdrop: "white" as "white" | "blur" | "page",
};

// ── Info page ────────────────────────────────────────────────
export const info = {
  // Photo of you, in public/images/info/. Set to null to hide it.
  portrait: { file: "portrait.jpg", width: 1600, height: 2000 } as
    | { file: string; width: number; height: number }
    | null,

  bio: [
    "I'm a sports photographer and videographer based in Summit, New Jersey, specializing in track and field and running.",
    "Since 2022 I've run Jake Weinberg Photography, creating editorial and commercial content for athletic, apparel and corporate brands. As a Contributing Photographer for Citius Mag, I cover events like the USATF Championships, the Millrose Games and the NYC Marathon.",
    "I shoot and write, so I deliver complete content packages: photography, video, race recaps, athlete quotes and social copy, on tight deadlines.",
  ],

  experience: [
    { role: "Photographer & Videographer", org: "Jake Weinberg Photography", dates: "2022 – Present", text: "Editorial and commercial photo and video for athletic, apparel and corporate brands." },
    { role: "Contributing Photographer", org: "Citius Mag", dates: "2023 – Present", text: "USATF Championships, Millrose Games, NYC Marathon, New Balance Nationals and the BANDIT Grand Prix." },
    { role: "Marketing Intern", org: "Walter Center for Career Achievement, Indiana University", dates: "2025 – 2026", text: "Event photography, editing and website content." },
  ],

  education: [
    { what: "B.A. Media Studies", where: "Montclair State University", dates: "Expected 2029" },
    { what: "Summer Journalism Program", where: "The School of The New York Times", dates: "" },
  ],

  skills: ["Sports photography", "Videography", "Photo and video editing", "Sports writing and copy", "Social content", "On-site transmission and same-day delivery"],

  gear: ["Canon R5 bodies", "24-70mm and 70-200mm f/2.8 lenses", "Godox strobes", "Photo Mechanic", "Adobe Premiere Pro"],

  goals:
    "I want to keep growing in sports media and brand storytelling: covering the biggest meets in the sport, building campaigns with running and athletic brands, and working toward credentials at major championships.",

  links: [
    { label: "Email", href: "mailto:hello@jakeweinberg.com", text: "hello@jakeweinberg.com" },
    { label: "Instagram", href: "https://instagram.com/jakeweinbergphoto", text: "@jakeweinbergphoto" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jake-weinberg-a0b81326a/", text: "Jake Weinberg" },
  ],

  clients: ["Nike", "New Balance", "ASICS", "On Running", "Disney", "JPMorgan Chase", "Citius Mag"],

  publications: ["Citius Mag"], // TODO: full list
};
