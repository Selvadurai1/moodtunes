# MoodTunes

## Current State
- Full-screen fixed background image (music-bg.dim_1920x1080.jpg) with dark overlays
- HomeView: Netflix-style mood rows, search, featured hero
- PlayerView: spinning vinyl disc, song info, progress bar, controls pill with shuffle/prev/play/next/repeat, volume slider, queue strip
- MiniPlayer: bottom bar with progress strip, cover thumbnail, play/pause, expand button
- PlayerContext manages audio playback, queue, seek, volume, shuffle, repeat

## Requested Changes (Diff)

### Add
- Use uploaded Blue Moon image (/assets/uploads/BLUE-MOON-L-1.jpg) as the full-screen background
- Heart/Like button on the left of song name in the player bottom controls panel
- Three-dot menu button on the right of song name
- Player bottom panel: frosted glossy glass card anchored to the bottom of the screen
- Bottom panel layout matches reference: heart | Song Name | three-dot menu, then artist/composer subtitle, then progress bar with timestamps, then controls row (shuffle | prev | play/pause large | next | repeat)

### Modify
- PlayerView: Remove the spinning vinyl disc and "Now Playing" top header. Replace with full bleed layout where the background image IS the album art (or the global blue moon bg). The controls are all in a bottom frosted-glass panel
- The bottom glass panel should be rounded at the top (rounded-t-3xl), with a drag handle pill indicator at the top center
- Play/Pause button in controls row should be larger, circular with a frosted ring
- MiniPlayer redesign: matches same bottom-sheet aesthetic — show heart, song name, composer, progress bar, shuffle/prev/play/next/repeat all in one compact frosted panel
- App.tsx: Replace background image reference to use the uploaded blue moon image

### Remove
- Spinning vinyl disc album art circle from PlayerView
- "Now Playing" top bar header when in player view (the chevron-down back button can remain as a floating button)
- Volume slider from full player (keep it minimal, reference image has no volume control)
- Queue strip from bottom of PlayerView

## Implementation Plan
1. Update App.tsx background to use /assets/uploads/BLUE-MOON-L-1.jpg
2. Rewrite PlayerView.tsx:
   - Floating back button top-left
   - Full background (the global bg shows through)
   - Bottom glass panel (rounded-t-3xl, backdrop-blur-xl, bg-black/40 + white/10)
   - Inside panel: drag handle pill, heart+title+three-dot row, subtitle, scrubber with timestamps, controls row
3. Rewrite MiniPlayer.tsx to match same aesthetic (glass bottom sheet, heart, song name, subtitle, progress, controls)
4. No backend changes needed

## UX Notes
- The reference shows a warm red/orange nebula background with a dark spherical object at the horizon — we use the uploaded Blue Moon image
- Controls row: shuffle (small), skip-prev (medium), play/pause (large circle ~56px), skip-next (medium), repeat (small) — horizontally distributed
- Heart icon outline by default, fills white/red on like
- Three-dot is just decorative / placeholder for future menu
- Glass panel: semi-transparent dark with strong blur so the background bleeds through beautifully
- No separate "player view" route needed — the bottom sheet slides up from MiniPlayer, but current two-view approach is kept for simplicity
