# How to Add Your Songs

## Step 1 — Drop your audio files here

Paste your `.mp3`, `.m4a`, or `.ogg` files into this folder:

```
src/frontend/public/songs/
```

Example:
```
src/frontend/public/songs/my-song.mp3
src/frontend/public/songs/another-track.mp3
```

## Step 2 — Register each song in the data file

Open `src/frontend/src/data/songs.ts` and add an entry to the `LOCAL_SONGS` array:

```ts
{
  id: "my-song",
  title: "My Song Title",
  artist: "Artist Name",
  album: "Album Name",
  mood: "Chill",           // Chill | Energetic | Focus | Happy | Sad | Party
  genre: "Pop",
  year: 2024n,
  duration: 210n,          // seconds as BigInt
  audioUrl: "/songs/my-song.mp3",
  coverUrl: "/assets/uploads/your-cover.jpg",  // optional cover image
},
```

## Step 3 — Rebuild the app

The app will automatically pick up your new songs and show them in the correct mood row on the home screen.

## Notes
- `mood` must be one of: `Chill`, `Energetic`, `Focus`, `Happy`, `Sad`, `Party`
- `year` and `duration` must use BigInt notation (`2024n`, `210n`)
- `audioUrl` must start with `/songs/` followed by your filename exactly
- Cover images go in `src/frontend/public/assets/` and are referenced as `/assets/<filename>`
