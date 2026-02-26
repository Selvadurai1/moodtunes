import { useState } from "react";
import {
  Play,
  Pause,
  Heart,
  Shuffle,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

export default function MiniPlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    isShuffled,
    repeatMode,
    togglePlayPause,
    openPlayer,
    playNext,
    playPrev,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const [isLiked, setIsLiked] = useState(false);

  if (!currentSong) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl overflow-hidden">
      {/* Progress bar strip at very top — 2px, no border-radius */}
      <div className="h-0.5 bg-white/10">
        <div
          className="h-full bg-white/70 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Glass panel */}
      <div
        className="border-t border-white/15 px-5 py-3 flex items-center gap-3"
        style={{
          background: "rgba(0, 0, 0, 0.50)",
          backdropFilter: "blur(32px) saturate(1.8)",
          WebkitBackdropFilter: "blur(32px) saturate(1.8)",
        }}
      >
        {/* Heart icon */}
        <button
          type="button"
          onClick={() => setIsLiked((prev) => !prev)}
          className="w-8 h-8 flex items-center justify-center rounded-full shrink-0 hover:bg-white/10 transition-all"
          aria-label={isLiked ? "Unlike" : "Like"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked ? "fill-red-400 text-red-400" : "text-white/60"
            }`}
          />
        </button>

        {/* Song info — clickable to open player */}
        <button
          type="button"
          onClick={openPlayer}
          className="flex-1 min-w-0 text-left"
          aria-label="Open player"
        >
          <p className="text-sm font-semibold text-white truncate leading-tight">
            {currentSong.title}
          </p>
          <p className="text-xs text-white/50 truncate">{currentSong.artist}</p>
        </button>

        {/* Shuffle */}
        <button
          type="button"
          onClick={toggleShuffle}
          className={`w-8 h-8 flex items-center justify-center rounded-full shrink-0 transition-all ${
            isShuffled ? "text-white" : "text-white/50 hover:text-white/80"
          }`}
          aria-label="Toggle shuffle"
        >
          <Shuffle className="w-3.5 h-3.5" />
        </button>

        {/* Skip Back */}
        <button
          type="button"
          onClick={playPrev}
          className="w-8 h-8 flex items-center justify-center rounded-full shrink-0 text-white/60 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Previous track"
        >
          <SkipBack className="w-4 h-4 fill-current" />
        </button>

        {/* Play/Pause */}
        <button
          type="button"
          onClick={togglePlayPause}
          className="w-11 h-11 rounded-full flex items-center justify-center text-white border border-white/25 shrink-0 hover:scale-105 active:scale-95 transition-all"
          style={{
            background: "rgba(0, 0, 0, 0.30)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.12)",
          }}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-white" />
          ) : (
            <Play className="w-4 h-4 fill-white ml-0.5" />
          )}
        </button>

        {/* Skip Forward */}
        <button
          type="button"
          onClick={playNext}
          className="w-8 h-8 flex items-center justify-center rounded-full shrink-0 text-white/60 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Next track"
        >
          <SkipForward className="w-4 h-4 fill-current" />
        </button>

        {/* Repeat */}
        <button
          type="button"
          onClick={cycleRepeat}
          className={`w-8 h-8 flex items-center justify-center rounded-full shrink-0 transition-all ${
            repeatMode !== "none" ? "text-white" : "text-white/50 hover:text-white/80"
          }`}
          aria-label={`Repeat: ${repeatMode}`}
        >
          {repeatMode === "one" ? (
            <Repeat1 className="w-3.5 h-3.5" />
          ) : (
            <Repeat className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
