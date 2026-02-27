import type { Song } from "../backend.d";

/**
 * LOCAL_SONGS — Static song catalogue served from /public/songs/
 *
 * To add your own songs:
 * 1. Drop your .mp3 files into src/frontend/public/songs/
 * 2. Add an entry below following the same shape
 * 3. Rebuild the app
 *
 * Mood values: Chill | Energetic | Focus | Happy | Sad | Party
 */
export const LOCAL_SONGS: Song[] = [
  // ── Chill ────────────────────────────────────────────────────────────────
  {
    id: "song1",
    title: "Blue Horizon",
    artist: "Luna Ray",
    album: "Midnight Drift",
    mood: "Chill",
    genre: "Lo-fi",
    year: 2023n,
    duration: 213n,
    audioUrl: "/songs/song1.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1.png",
  },
  {
    id: "song2",
    title: "Ocean Glass",
    artist: "Velvet Tide",
    album: "Still Waters",
    mood: "Chill",
    genre: "Ambient",
    year: 2022n,
    duration: 248n,
    audioUrl: "/songs/song2.mp3",
    coverUrl: "/assets/uploads/BLUE-MOON-L-1.jpg",
  },

  // ── Energetic ────────────────────────────────────────────────────────────
  {
    id: "song3",
    title: "Electric Rush",
    artist: "Neon Pulse",
    album: "High Voltage",
    mood: "Energetic",
    genre: "Electronic",
    year: 2024n,
    duration: 195n,
    audioUrl: "/songs/song3.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_17-46-51-444-1-2.jpg",
  },
  {
    id: "song4",
    title: "Ignition",
    artist: "Storm Drive",
    album: "Turbo Wave",
    mood: "Energetic",
    genre: "Drum & Bass",
    year: 2023n,
    duration: 188n,
    audioUrl: "/songs/song4.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1-4.png",
  },

  // ── Focus ────────────────────────────────────────────────────────────────
  {
    id: "song5",
    title: "Deep Current",
    artist: "Mind Frame",
    album: "Flow State",
    mood: "Focus",
    genre: "Instrumental",
    year: 2023n,
    duration: 274n,
    audioUrl: "/songs/song5.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1.png",
  },
  {
    id: "song6",
    title: "Clarity Code",
    artist: "Auric System",
    album: "Signal Depth",
    mood: "Focus",
    genre: "Post-Rock",
    year: 2022n,
    duration: 306n,
    audioUrl: "/songs/song6.mp3",
    coverUrl: "/assets/uploads/BLUE-MOON-L-1.jpg",
  },

  // ── Happy ────────────────────────────────────────────────────────────────
  {
    id: "song7",
    title: "Golden Hour",
    artist: "Sunbeam Collective",
    album: "Warm Days",
    mood: "Happy",
    genre: "Indie Pop",
    year: 2024n,
    duration: 222n,
    audioUrl: "/songs/song7.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_17-46-51-444-1-2.jpg",
  },
  {
    id: "song8",
    title: "Summer Bounce",
    artist: "The Bright Sides",
    album: "Carefree",
    mood: "Happy",
    genre: "Pop",
    year: 2023n,
    duration: 198n,
    audioUrl: "/songs/song8.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1-4.png",
  },

  // ── Sad ──────────────────────────────────────────────────────────────────
  {
    id: "song9",
    title: "Last Letter",
    artist: "Ember Falls",
    album: "Quiet Hours",
    mood: "Sad",
    genre: "Acoustic",
    year: 2022n,
    duration: 241n,
    audioUrl: "/songs/song9.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1.png",
  },
  {
    id: "song10",
    title: "Empty Rooms",
    artist: "Hollow Echo",
    album: "Fragments",
    mood: "Sad",
    genre: "Alternative",
    year: 2023n,
    duration: 263n,
    audioUrl: "/songs/song10.mp3",
    coverUrl: "/assets/uploads/BLUE-MOON-L-1.jpg",
  },

  // ── Party ────────────────────────────────────────────────────────────────
  {
    id: "song11",
    title: "Friday Night Fire",
    artist: "Club Voltage",
    album: "All Night Long",
    mood: "Party",
    genre: "Dance",
    year: 2024n,
    duration: 204n,
    audioUrl: "/songs/song11.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_17-46-51-444-1-2.jpg",
  },
  {
    id: "song12",
    title: "Lights Down Low",
    artist: "Bassline Kings",
    album: "Rave Horizon",
    mood: "Party",
    genre: "House",
    year: 2023n,
    duration: 217n,
    audioUrl: "/songs/song12.mp3",
    coverUrl: "/assets/uploads/Picsart_26-02-26_18-18-44-297-1-4.png",
  },
];
