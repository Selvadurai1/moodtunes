# MoodTunes

## Current State
MoodTunes is a music streaming app with a cinematic full-screen background, Netflix-style mood rows (Chill, Energetic, Focus, Happy, Sad, Party), a frosted glass bottom player panel, and a persistent mini player. Song data currently comes from the Motoko backend canister via `useAllSongs`, `useFeaturedSongs`, and `getSongsByMood` queries. The `Song` type includes an `audioUrl` field that points to a hosted audio source.

## Requested Changes (Diff)

### Add
- A `src/frontend/public/songs/` folder where users can drop their own `.mp3`/`.m4a`/`.ogg` files.
- A static `songs-manifest.ts` (or inline data file) that defines all local song metadata — title, artist, album, mood, genre, year, cover image path, and `audioUrl` pointing to `/songs/<filename>`.
- The app must read songs from this static manifest instead of (or in addition to) the backend canister, so local files play directly without a backend call.
- A `HOW_TO_ADD_SONGS.md` inside `public/songs/` explaining exactly which folder to paste audio files into.

### Modify
- `useQueries.ts`: Replace or augment the backend queries with a local static data source. Songs should come from the static manifest. The hook API (`useAllSongs`, `useFeaturedSongs`, `useSongsByMood`) should remain the same shape so all existing UI components continue to work unchanged.
- Song `audioUrl` values must use the pattern `/songs/<filename>.mp3` so the browser fetches the file from `public/songs/`.

### Remove
- Dependency on backend canister calls for song listing (the backend actor queries for songs can be bypassed; the player context and audio playback remain unchanged).

## Implementation Plan
1. Create `src/frontend/public/songs/` directory with a `HOW_TO_ADD_SONGS.md` placeholder.
2. Create `src/frontend/src/data/songs.ts` — a static TypeScript array of `Song` objects. Populate with ~12 demo entries that use `/songs/song1.mp3`, `/songs/song2.mp3`, etc. as `audioUrl` and a placeholder cover `/assets/uploads/Picsart_26-02-26_18-18-44-297-1.png` or per-mood cover images. Each song must have `id`, `title`, `artist`, `album`, `mood`, `genre`, `year` (BigInt), `audioUrl`, `coverUrl`.
3. Rewrite `src/frontend/src/hooks/useQueries.ts` so all three hooks (`useAllSongs`, `useFeaturedSongs`, `useSongsByMood`) return data from the static `songs.ts` array — no backend actor calls. Wrap in `useQuery` with a static queryFn so the rest of the app (React Query, loading states, etc.) works identically.
4. Verify types match `backend.d.ts` Song interface exactly (duration as `bigint`, year as `bigint`).

## UX Notes
- The UI design (frosted glass player, full-screen background, mood rows) does NOT change — only the data source changes.
- Background image stays as `/assets/uploads/BLUE-MOON-L-1.jpg`.
- Cover art for demo songs can reuse the uploaded player screenshots as mood-themed covers.
- Users paste their `.mp3` files into `public/songs/` and edit `src/data/songs.ts` to add their song entries — no backend changes needed.
