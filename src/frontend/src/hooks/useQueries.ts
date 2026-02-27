import { useQuery } from "@tanstack/react-query";
import { LOCAL_SONGS } from "../data/songs";
import type { Song } from "../backend.d";

export type { Song };

export function useAllSongs() {
  return useQuery<Song[]>({
    queryKey: ["songs", "all"],
    queryFn: async () => LOCAL_SONGS,
    staleTime: Infinity,
  });
}

export function useFeaturedSongs() {
  return useQuery<Song[]>({
    queryKey: ["songs", "featured"],
    queryFn: async () => LOCAL_SONGS.slice(0, 5),
    staleTime: Infinity,
  });
}

export function useSongsByMood(mood: string) {
  return useQuery<Song[]>({
    queryKey: ["songs", "mood", mood],
    queryFn: async () =>
      LOCAL_SONGS.filter(
        (s) => s.mood.toLowerCase() === mood.toLowerCase()
      ),
    enabled: !!mood,
    staleTime: Infinity,
  });
}
