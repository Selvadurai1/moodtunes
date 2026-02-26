import { useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Song } from "../backend.d";

export type { Song };

export function useAllSongs() {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["songs", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSongs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useFeaturedSongs() {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["songs", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedSongs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSongsByMood(mood: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["songs", "mood", mood],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSongsByMood(mood);
    },
    enabled: !!actor && !isFetching && !!mood,
    staleTime: 5 * 60 * 1000,
  });
}
