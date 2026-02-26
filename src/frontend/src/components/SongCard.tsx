import { Play, Music } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import type { Song } from "../hooks/useQueries";

interface SongCardProps {
  song: Song;
  queue: Song[];
  animDelay?: number;
}

export default function SongCard({ song, queue, animDelay = 0 }: SongCardProps) {
  const { playSong, currentSong, isPlaying } = usePlayer();
  const isActive = currentSong?.id === song.id;

  const handleClick = () => {
    playSong(song, queue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="song-card shrink-0 w-36 cursor-pointer group text-left bg-transparent border-0 p-0"
      style={{
        opacity: 0,
        animation: `fadeInUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${animDelay}ms forwards`,
      }}
    >
      {/* Cover Art */}
      <div className="relative w-36 h-36 rounded-xl overflow-hidden mb-2 glass">
        {song.coverUrl ? (
          <img
            src={song.coverUrl}
            alt={`${song.title} cover`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Music className="w-8 h-8 text-white/30" />
          </div>
        )}

        {/* Overlay on hover / active */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
          style={{ background: "rgba(0,0,0,0.45)" }}
        >
          {isActive && isPlaying ? (
            /* Equalizer bars */
            <div className="flex items-end gap-0.5 h-5">
              <div className="w-1 bg-white rounded-sm eq-bar-1" style={{ height: 4 }} />
              <div className="w-1 bg-white rounded-sm eq-bar-2" style={{ height: 10 }} />
              <div className="w-1 bg-white rounded-sm eq-bar-3" style={{ height: 6 }} />
              <div className="w-1 bg-white rounded-sm eq-bar-4" style={{ height: 14 }} />
            </div>
          ) : (
            <div className="w-10 h-10 glass-strong rounded-full flex items-center justify-center shadow-glow">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
          )}
        </div>

        {/* Active indicator ring */}
        {isActive && (
          <div className="absolute inset-0 rounded-xl border-2 border-primary/80 pulse-glow pointer-events-none" />
        )}
      </div>

      {/* Info */}
      <div className="px-0.5">
        <p
          className={`text-sm font-medium truncate leading-tight mb-0.5 transition-colors ${
            isActive ? "text-primary" : "text-white"
          }`}
        >
          {song.title}
        </p>
        <p className="text-xs text-white/50 truncate">{song.artist}</p>
      </div>
    </button>
  );
}
