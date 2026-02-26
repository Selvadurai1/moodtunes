import { useCallback, useState, type ChangeEvent } from "react";
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Heart,
  MoreHorizontal,
  Music,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function PlayerView() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    isShuffled,
    repeatMode,
    togglePlayPause,
    playNext,
    playPrev,
    seekTo,
    toggleShuffle,
    cycleRepeat,
    closePlayer,
  } = usePlayer();

  const [isLiked, setIsLiked] = useState(false);

  const handleSeek = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      seekTo(parseFloat(e.target.value));
    },
    [seekTo]
  );

  if (!currentSong) {
    return (
      <div className="relative h-full overflow-hidden flex flex-col items-center justify-center">
        {/* Back button */}
        <button
          type="button"
          onClick={closePlayer}
          className="absolute top-4 left-4 w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all hover:bg-white/10"
          aria-label="Back to home"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
        <Music className="w-16 h-16 mb-4 text-white/30" />
        <p className="text-white/40">No song selected</p>
        <button
          type="button"
          onClick={closePlayer}
          className="mt-4 glass px-4 py-2 rounded-full text-sm text-white/60 hover:text-white transition-colors"
        >
          Browse Music
        </button>
      </div>
    );
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative h-full overflow-hidden">
      {/* Floating back button — top-left */}
      <button
        type="button"
        onClick={closePlayer}
        className="absolute top-5 left-5 z-10 w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all hover:bg-white/10"
        aria-label="Back to home"
      >
        <ChevronDown className="w-5 h-5" />
      </button>

      {/* Bottom glass panel */}
      <div
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl border-t border-white/15 px-6 pt-4 pb-8"
        style={{
          background: "rgba(0, 0, 0, 0.40)",
          backdropFilter: "blur(32px) saturate(1.8)",
          WebkitBackdropFilter: "blur(32px) saturate(1.8)",
        }}
      >
        {/* Drag handle */}
        <div className="w-10 h-1 bg-white/30 rounded-full mx-auto mb-5" />

        {/* Row 1: Heart | Title | More */}
        <div className="flex items-center gap-3 mb-1">
          <button
            type="button"
            onClick={() => setIsLiked((prev) => !prev)}
            className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
            aria-label={isLiked ? "Unlike" : "Like"}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isLiked
                  ? "fill-red-400 text-red-400"
                  : "text-white/60"
              }`}
            />
          </button>

          <div className="flex-1 min-w-0">
            <p className="font-bold text-white text-base leading-tight truncate">
              {currentSong.title}
            </p>
          </div>

          <button
            type="button"
            className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
            aria-label="More options"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Row 2: Artist subtitle */}
        <p className="text-sm text-white/60 px-1 mb-4 truncate">
          {currentSong.artist}
        </p>

        {/* Progress scrubber */}
        <div className="mb-1">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            step={0.1}
            onChange={handleSeek}
            className="scrubber w-full"
            aria-label="Seek position"
            style={{
              background: `linear-gradient(to right, rgba(255,255,255,0.85) ${progress}%, rgba(255,255,255,0.20) ${progress}%)`,
            }}
          />
        </div>

        {/* Timestamps */}
        <div className="flex justify-between text-xs text-white/50 mb-5">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between">
          {/* Shuffle */}
          <button
            type="button"
            onClick={toggleShuffle}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition-all ${
              isShuffled
                ? "text-white"
                : "text-white/50 hover:text-white/80"
            }`}
            aria-label="Toggle shuffle"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          {/* Skip Back */}
          <button
            type="button"
            onClick={playPrev}
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Previous track"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          {/* Play/Pause — large center button */}
          <button
            type="button"
            onClick={togglePlayPause}
            className="w-16 h-16 glass rounded-full flex items-center justify-center text-white border border-white/20 shadow-lg hover:scale-105 active:scale-95 transition-all"
            style={{
              background: "rgba(0, 0, 0, 0.30)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.15)",
            }}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-white" />
            ) : (
              <Play className="w-7 h-7 fill-white ml-1" />
            )}
          </button>

          {/* Skip Forward */}
          <button
            type="button"
            onClick={playNext}
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Next track"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          {/* Repeat */}
          <button
            type="button"
            onClick={cycleRepeat}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition-all ${
              repeatMode !== "none"
                ? "text-white"
                : "text-white/50 hover:text-white/80"
            }`}
            aria-label={`Repeat: ${repeatMode}`}
          >
            {repeatMode === "one" ? (
              <Repeat1 className="w-4 h-4" />
            ) : (
              <Repeat className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
