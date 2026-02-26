import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { Song } from "../hooks/useQueries";

type RepeatMode = "none" | "one" | "all";

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isShuffled: boolean;
  repeatMode: RepeatMode;
  queue: Song[];
  view: "home" | "player";
}

interface PlayerActions {
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlayPause: () => void;
  playNext: () => void;
  playPrev: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  setView: (view: "home" | "player") => void;
  openPlayer: () => void;
  closePlayer: () => void;
}

const PlayerContext = createContext<(PlayerState & PlayerActions) | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("none");
  const [queue, setQueue] = useState<Song[]>([]);
  const [view, setView] = useState<"home" | "player">("home");

  // Store mutable refs for values used in event handlers to avoid re-registering
  const repeatModeRef = useRef(repeatMode);
  const queueRef = useRef(queue);
  const currentSongRef = useRef(currentSong);
  const isShuffledRef = useRef(isShuffled);

  useEffect(() => { repeatModeRef.current = repeatMode; }, [repeatMode]);
  useEffect(() => { queueRef.current = queue; }, [queue]);
  useEffect(() => { currentSongRef.current = currentSong; }, [currentSong]);
  useEffect(() => { isShuffledRef.current = isShuffled; }, [isShuffled]);

  // Register audio event listeners once
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    const onEnded = () => {
      const rm = repeatModeRef.current;
      const q = queueRef.current;
      const cs = currentSongRef.current;
      const shuffled = isShuffledRef.current;

      if (rm === "one") {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return;
      }

      if (!cs || q.length === 0) return;
      const currentIndex = q.findIndex((s) => s.id === cs.id);

      if (shuffled) {
        const nextIndex = Math.floor(Math.random() * q.length);
        setCurrentSong(q[nextIndex]);
      } else {
        const nextIndex = currentIndex + 1;
        if (nextIndex < q.length) {
          setCurrentSong(q[nextIndex]);
        } else if (rm === "all") {
          setCurrentSong(q[0]);
        } else {
          setIsPlaying(false);
        }
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Auto-play when song changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    audio.src = currentSong.audioUrl;
    audio.load();
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => setIsPlaying(false));
    }
  }, [currentSong]);

  const playSong = useCallback((song: Song, newQueue?: Song[]) => {
    setCurrentSong(song);
    if (newQueue) setQueue(newQueue);
    setView("player");
  }, []);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [isPlaying]);

  const playNext = useCallback(() => {
    const q = queueRef.current;
    const cs = currentSongRef.current;
    const shuffled = isShuffledRef.current;
    const rm = repeatModeRef.current;

    if (!cs || q.length === 0) return;
    const currentIndex = q.findIndex((s) => s.id === cs.id);

    if (shuffled) {
      const nextIndex = Math.floor(Math.random() * q.length);
      setCurrentSong(q[nextIndex]);
    } else {
      const nextIndex = currentIndex + 1;
      if (nextIndex < q.length) {
        setCurrentSong(q[nextIndex]);
      } else if (rm === "all") {
        setCurrentSong(q[0]);
      }
    }
  }, []);

  const playPrev = useCallback(() => {
    const audio = audioRef.current;
    const q = queueRef.current;
    const cs = currentSongRef.current;
    const rm = repeatModeRef.current;

    if (!audio) return;

    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    if (!cs || q.length === 0) return;
    const currentIndex = q.findIndex((s) => s.id === cs.id);
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      setCurrentSong(q[prevIndex]);
    } else if (rm === "all") {
      setCurrentSong(q[q.length - 1]);
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(Math.max(0, Math.min(1, v)));
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffled((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === "none") return "all";
      if (prev === "all") return "one";
      return "none";
    });
  }, []);

  const openPlayer = useCallback(() => setView("player"), []);
  const closePlayer = useCallback(() => setView("home"), []);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        currentTime,
        duration,
        volume,
        isShuffled,
        repeatMode,
        queue,
        view,
        playSong,
        togglePlayPause,
        playNext,
        playPrev,
        seekTo,
        setVolume,
        toggleShuffle,
        cycleRepeat,
        setView,
        openPlayer,
        closePlayer,
      }}
    >
      {/* Audio element for background music playback */}
      <audio ref={audioRef} preload="metadata">
        <track kind="captions" />
      </audio>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
