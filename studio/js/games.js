/* ==========================================================================
   Truth Interactive — Games registry
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, update or announce a game.
   The studio page renders every section (flagship showcase, mobile games,
   PC games, upcoming titles) from this list.

   HOW TO ADD A GAME
   1. Put its images in  studio/img/games/<your-game-id>/
   2. Copy the template at the bottom of this file into TI_GAMES and fill it in.
   3. Paths are relative to /studio/ (e.g. "img/games/my-game/cover.webp").

   FIELD REFERENCE
   id           unique, lowercase, no spaces (used for anchors)
   title        game name
   tagline      one short line
   description  one or two sentences
   genre        e.g. "Parking Puzzle"
   platforms    any of: "android", "ios", "pc", "console", "web"
   status       one of:
                  "released"        publicly available (add a store link)
                  "coming-soon"     finished or nearly finished, not public yet
                  "in-development"  confirmed and being built
                  "upcoming"        announced, details still to come
   featured     true = shown as the large flagship showcase (one game)
   icon         square image path, or ""
   cover        wide artwork path (landscape works best for PC), or ""
   screenshots  [{ src, alt, caption }]  — portrait for mobile, landscape for PC
   trailer      { src, poster } muted looping clip, or null
   facts        [{ value, label }] short highlights shown as large numbers
   worlds       list of environment names, or []
   storeLinks   { googlePlay, appStore, steam, epic, itch } — leave "" until
                the public URL exists; buttons only appear for filled links
   statusNote   short honest availability line shown on the page

   WHERE EACH GAME APPEARS (automatic)
   featured: true                       -> large flagship showcase in "Our Games"
   platforms includes "pc"              -> "PC Games" section (wide letterbox cards);
                                           the Coming Soon panel disappears
   status "upcoming" / "in-development" -> "More games coming soon" (replaces a
                                           placeholder slot), unless it's PC
   any other mobile game                -> compact rows under the flagship

   Only real, verified information belongs here. Leave fields empty rather
   than guessing — empty fields are simply not shown.
   ========================================================================== */

window.TI_GAMES = [
  {
    id: "parking-panic-3d",
    title: "Parking Panic 3D",
    tagline: "Think. Slide. Clear.",
    description:
      "A 3D parking puzzle game built for quick, satisfying sessions. Slide cars to clear a jammed lot, plan every move, and unlock new vehicles for your garage.",
    genre: "3D Hypercasual / Parking Puzzle",
    platforms: ["android"],
    orientation: "Portrait",
    status: "coming-soon",
    statusNote: "Google Play listing coming soon",
    featured: true,
    icon: "img/games/parking-panic-3d/icon-256.webp",
    cover: "img/games/parking-panic-3d/feature-1024.webp",
    trailer: {
      src: "img/games/parking-panic-3d/trailer-loop-960.mp4",
      poster: "img/games/parking-panic-3d/trailer-poster-1280.webp"
    },
    facts: [
      { value: "150", label: "Challenging parking puzzle levels" },
      { value: "10", label: "Colorful 3D environments" },
      { value: "9:16", label: "Portrait, one-handed play" }
    ],
    worlds: ["City", "Beach", "Night City", "Winter", "Airport", "Rainy Downtown", "Mountain Resort", "Warehouse"],
    screenshots: [
      {
        src: "img/games/parking-panic-3d/shot-01-clear-the-jam-540.webp",
        alt: "City level 12 partway through, with cars packed into a parking grid, under the headline \"Clear the jam!\"",
        caption: "Clear the jam"
      },
      {
        src: "img/games/parking-panic-3d/shot-02-150-levels-540.webp",
        alt: "A crowded snowy Winter puzzle at level 143, under the headline \"150 challenging levels\".",
        caption: "150 challenging levels"
      },
      {
        src: "img/games/parking-panic-3d/shot-03-10-worlds-540.webp",
        alt: "Six gameplay views labelled Beach, Night City, Winter, Airport, Rainy Downtown and Mountain Resort, under the headline \"Explore 10 unique worlds\".",
        caption: "10 unique worlds"
      },
      {
        src: "img/games/parking-panic-3d/shot-04-think-before-you-move-540.webp",
        alt: "Warehouse level 98, with a dashed arrow labelled \"Move 1\" showing the yellow bus sliding down one space, under the headline \"Think before you move\".",
        caption: "Think before you move"
      },
      {
        src: "img/games/parking-panic-3d/shot-05-build-your-garage-540.webp",
        alt: "The Garage screen showing the red City Hatch, the car selection list and the coin balance, under the headline \"Build your garage\".",
        caption: "Build your garage"
      }
    ],
    storeLinks: {
      googlePlay: "" // Paste the public Play Store URL here once the listing is live.
    }
  }

  /* ---------- TEMPLATE: copy, uncomment and fill in ----------
  ,{
    id: "my-next-game",
    title: "",
    tagline: "",
    description: "",
    genre: "",
    platforms: ["pc"],
    orientation: "",
    status: "in-development",
    statusNote: "",
    featured: false,
    icon: "",
    cover: "img/games/my-next-game/cover-1600.webp",
    trailer: null,
    facts: [],
    worlds: [],
    screenshots: [],
    storeLinks: { steam: "" }
  }
  ------------------------------------------------------------ */
];
