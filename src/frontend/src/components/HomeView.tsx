import { useRef, useState } from "react";
import { Search, Music, X } from "lucide-react";
import { useAllSongs, useFeaturedSongs, type Song } from "../hooks/useQueries";
import { usePlayer } from "../context/PlayerContext";
import SongCard from "./SongCard";
import { Skeleton } from "@/components/ui/skeleton";

const MOODS = ["Chill", "Energetic", "Focus", "Happy", "Sad", "Party"];

const MOOD_EMOJI: Record<string, string> = {
  Chill: "🌙",
  Energetic: "⚡",
  Focus: "🎯",
  Happy: "☀️",
  Sad: "🌧️",
  Party: "🎉",
};

const MOOD_GRADIENT: Record<string, string> = {
  Chill: "from-blue-500/20 to-indigo-500/10",
  Energetic: "from-orange-500/20 to-red-500/10",
  Focus: "from-emerald-500/20 to-teal-500/10",
  Happy: "from-yellow-500/20 to-amber-500/10",
  Sad: "from-slate-500/20 to-blue-800/10",
  Party: "from-pink-500/20 to-purple-500/10",
};

function MoodRow({ mood, songs }: { mood: string; songs: Song[] }) {
  const rowRef = useRef<HTMLDivElement>(null);

  if (songs.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4 px-6">
        <span className="text-xl">{MOOD_EMOJI[mood] ?? "🎵"}</span>
        <h2 className="font-display text-lg font-semibold text-white tracking-wide">
          {mood}
        </h2>
        <div className={`h-px flex-1 bg-gradient-to-r ${MOOD_GRADIENT[mood] ?? "from-white/10 to-transparent"}`} />
      </div>
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 pb-2"
      >
        {songs.map((song, i) => (
          <SongCard key={song.id} song={song} queue={songs} animDelay={i * 50} />
        ))}
      </div>
    </section>
  );
}

function SkeletonRow() {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4 px-6">
        <Skeleton className="h-4 w-4 rounded-full bg-white/10" />
        <Skeleton className="h-5 w-24 bg-white/10" />
      </div>
      <div className="flex gap-4 px-6">
        {["s1","s2","s3","s4","s5"].map((k) => (
          <div key={k} className="shrink-0 w-36">
            <Skeleton className="w-36 h-36 rounded-xl bg-white/10 mb-2" />
            <Skeleton className="h-3 w-28 bg-white/10 mb-1" />
            <Skeleton className="h-3 w-20 bg-white/10" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function HomeView() {
  const { data: allSongs, isLoading } = useAllSongs();
  const { data: featuredSongs, isLoading: featLoading } = useFeaturedSongs();
  const { currentSong, isPlaying, playSong } = usePlayer();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Group songs by mood
  const songsByMood = MOODS.reduce<Record<string, Song[]>>((acc, mood) => {
    acc[mood] = (allSongs ?? []).filter(
      (s) => s.mood.toLowerCase() === mood.toLowerCase()
    );
    return acc;
  }, {});

  // Search filter
  const filteredSongs = searchQuery
    ? (allSongs ?? []).filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.album.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  const featured = featuredSongs?.[0] ?? allSongs?.[0];

  return (
    <div className="flex flex-col h-full">
      {/* Top Navbar */}
      <header className="glass-dark flex items-center justify-between px-6 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/30 border border-primary/50 flex items-center justify-center glow-primary">
            <Music className="w-4 h-4 text-white" />
          </div>
          <span className="font-display text-xl font-bold text-white text-glow tracking-tight">
            MoodTunes
          </span>
        </div>

        <div className="flex items-center gap-3">
          {showSearch && (
            <div className="flex items-center glass rounded-full px-4 py-2 gap-2 animate-fade-in">
              <Search className="w-4 h-4 text-white/60" />
              <input
                type="text"
                placeholder="Search songs, artists…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white placeholder:text-white/40 text-sm outline-none w-48"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery("")} className="text-white/40 hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
          <button
            onClick={() => {
              setShowSearch((v) => !v);
              if (showSearch) setSearchQuery("");
            }}
            type="button"
            className="w-9 h-9 glass rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            {showSearch ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Scrollable content */}
      <main className="flex-1 overflow-y-auto scrollbar-hide pb-28">
        {/* Search results */}
        {filteredSongs && (
          <div className="px-6 pt-6 mb-8">
            <h2 className="font-display text-lg font-semibold text-white mb-4">
              {filteredSongs.length} results for &ldquo;{searchQuery}&rdquo;
            </h2>
            <div className="flex flex-wrap gap-4">
              {filteredSongs.map((song, i) => (
                <SongCard key={song.id} song={song} queue={filteredSongs} animDelay={i * 30} />
              ))}
              {filteredSongs.length === 0 && (
                <p className="text-white/40 text-sm">No songs found.</p>
              )}
            </div>
          </div>
        )}

        {!filteredSongs && (
          <>
            {/* Hero Section */}
            {(featLoading || isLoading) ? (
              <div className="mx-6 mt-6 mb-8 h-48 rounded-2xl glass animate-pulse" />
            ) : featured ? (
              <button
                type="button"
                className="mx-6 mt-6 mb-8 relative rounded-2xl overflow-hidden cursor-pointer group w-[calc(100%-3rem)] text-left"
                onClick={() => playSong(featured, allSongs ?? [])}
              >
                {/* Cover image */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: featured.coverUrl
                      ? `url('${featured.coverUrl}')`
                      : "none",
                    filter: "blur(2px) brightness(0.6)",
                    transform: "scale(1.05)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                <div className="relative p-8 flex items-end gap-4">
                  <div
                    className="w-20 h-20 rounded-xl shrink-0 overflow-hidden shadow-glow bg-white/10"
                    style={{
                      backgroundImage: featured.coverUrl
                        ? `url('${featured.coverUrl}')`
                        : "none",
                      backgroundSize: "cover",
                    }}
                  />
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-1 block">
                      {currentSong?.id === featured.id && isPlaying ? "▶ Now Playing" : "Featured"}
                    </span>
                    <h1 className="font-display text-2xl font-bold text-white leading-tight mb-1">
                      {featured.title}
                    </h1>
                    <p className="text-white/60 text-sm">{featured.artist}</p>
                  </div>
                  <div className="ml-auto">
                    <div className="w-12 h-12 glass-strong rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-white text-lg">▶</span>
                    </div>
                  </div>
                </div>
              </button>
            ) : null}

            {/* Mood rows */}
            {isLoading
              ? MOODS.map((m) => <SkeletonRow key={m} />)
              : MOODS.map((mood) => (
                  <MoodRow key={mood} mood={mood} songs={songsByMood[mood]} />
                ))}

            {/* All songs fallback if no mood groupings */}
            {!isLoading && allSongs && allSongs.length > 0 &&
              MOODS.every((m) => (songsByMood[m]?.length ?? 0) === 0) && (
                <section className="mb-8">
                  <div className="flex items-center gap-2 mb-4 px-6">
                    <span className="text-xl">🎵</span>
                    <h2 className="font-display text-lg font-semibold text-white tracking-wide">
                      All Songs
                    </h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                  <div className="flex gap-4 overflow-x-auto scrollbar-hide px-6 pb-2">
                    {allSongs.map((song, i) => (
                      <SongCard key={song.id} song={song} queue={allSongs} animDelay={i * 50} />
                    ))}
                  </div>
                </section>
              )}
          </>
        )}
      </main>
    </div>
  );
}
