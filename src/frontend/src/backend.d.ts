import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Song {
    id: string;
    title: string;
    duration: bigint;
    album: string;
    mood: string;
    year: bigint;
    audioUrl: string;
    genre: string;
    artist: string;
    coverUrl: string;
}
export interface backendInterface {
    getAllSongs(): Promise<Array<Song>>;
    getFeaturedSongs(): Promise<Array<Song>>;
    getSong(id: string): Promise<Song | null>;
    getSongsByGenre(genre: string): Promise<Array<Song>>;
    getSongsByMood(mood: string): Promise<Array<Song>>;
}
