// ─────────────────────────────────────────────────────────────
// ALL WORK LIVES HERE.
// To add a project:
//   1. Put its photos in  public/images/<slug>/ (keep your filenames)
//   2. Copy an entry below, change the fields, list the photo files.
// Order in this list = order on the site (newest first). The home page
// shows the first few (site.homeCount in src/data/site.ts).
// ─────────────────────────────────────────────────────────────

export type Category = "Editorial" | "Commercial" | "Personal";

export type Photo = {
  file: string; // filename inside public/images/<slug>/ (a .mp4 lives in public/video/<slug>/ and plays as a silent loop)
  width: number; // original pixel size, used to reserve space
  height: number;
  alt?: string;
  half?: boolean; // force side-by-side, e.g. to pair two landscapes
};

export type Project = {
  slug: string; // used in the URL: /projects/<slug>
  folder?: string; // photo folder in public/images/ if not the slug
  title: string;
  client?: string;
  category?: Category; // drives the Projects filter tabs
  date: string; // "YYYY-MM", shown as month and year, e.g. "2026-10" → Oct 2026
  location?: string;
  summary?: string;
  cover: string; // one of the photo files
  // Optional silent looping video shown instead of the cover photo on the home
  // page and Projects list. The file lives in public/video/<slug>/, with a
  // .jpg of the same name beside it as the still shown while it loads.
  coverVideo?: { file: string; width: number; height: number };
  photos: Photo[];
  // Optional case study shown under the photos. Each part is hidden when left out.
  caseStudy?: {
    audience?: string; // who the work was for
    goal?: string; // what the client needed
    approach?: string; // strategy and how you shot it
    challenge?: string; // what made it hard
    results?: string; // what happened: delivery speed, how it was used, numbers
    takeaways?: string[]; // 2-3 lessons
  };
};

export const projects: Project[] = [
  {
    slug: "nycm-endorphins-cheerzone",
    title: "NYCM Endorphins Cheerzone",
    client: "Endorphins Running",
    date: "2026-11",
    location: "Brooklyn",
    cover: "JWP 77.jpg",
    photos: [
      { file: "2P0A6407_1.mp4", width: 1600, height: 900 },
      { file: "JWP 8.jpg", width: 2001, height: 3000 },
      { file: "JWP 43.jpg", width: 2001, height: 3000 },
      { file: "JWP 51.jpg", width: 2001, height: 3000 },
      { file: "JWP 58.jpg", width: 2001, height: 3000 },
      { file: "JWP 66.jpg", width: 2001, height: 3000 },
      { file: "JWP 77.jpg", width: 2001, height: 3000 },
      { file: "JWP 120.jpg", width: 3000, height: 2001 },
      { file: "JWP 133.jpg", width: 2001, height: 3000 },
      { file: "JWP 147.jpg", width: 3000, height: 2001 },
      { file: "2P0A6407.mp4", width: 1600, height: 900 },
    ],
  },
  {
    slug: "grand-slam-track-philadelphia",
    folder: "gst-philly",
    title: "Grand Slam Track Philadelphia",
    client: "Citius Mag",
    category: "Editorial",
    date: "2025-05",
    location: "Franklin Field, Philadelphia",
    summary: "Editorial race coverage of Grand Slam Track’s Philadelphia Slam for Citius Mag, May 31 to June 1, 2025.",
    cover: "JWP-6.jpg",
    photos: [
      { file: "JWP-11.jpg", width: 2576, height: 1718, alt: "Sprinters seen from above through a gap in the stands" },
      { file: "JWP-6.jpg", width: 1718, height: 2576, alt: "Sprinters from above with long shadows on the track" },
      { file: "JWP-17.jpg", width: 1926, height: 2576, alt: "Middle-distance runner in full stride on the back straight" },
      { file: "JWP-90.jpg", width: 2576, height: 1718, alt: "Pack of distance runners racing past the stands" },
      { file: "JWP-30.jpg", width: 1854, height: 2576, alt: "Sprinter breaking the tape at the finish" },
      { file: "JWP-65.jpg", width: 1718, height: 2576, alt: "Hurdler smiling on the infield before her race" },
      { file: "JWP-103.jpg", width: 2091, height: 2576, alt: "Distance runner raising his arms as he wins" },
    ],
    caseStudy: {
      audience: "Citius Mag’s social followers",
      goal: "Clean editorial race images Citius Mag could post across its social channels during the meet.",
      approach: "I worked from a variety of positions around Franklin Field across both days of racing, choosing angles with clean, uncluttered backgrounds so each athlete stands out and every frame works as a standalone social post.",
      challenge: "Franklin Field put tight limits on where media could stand and move, so the strongest angles had to be found and planned around those restrictions before the races started.",
      results: "Edited images were delivered the same day, ready for Citius Mag to post while the meet was still the story.",
      takeaways: [
        "It never hurts to be early and walk the venue. Scouting the angles before the first race is what made the clean backgrounds possible.",
      ],
    },
  },
];
