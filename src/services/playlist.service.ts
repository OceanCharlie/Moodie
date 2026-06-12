import axiosInstance from "@/lib/axios";
import { ApiResponse } from "@/types/api";
import { Playlist, PlaylistItem } from "@/types/playlist";

export async function getPlaylists() {
    const res = await axiosInstance.get<ApiResponse<Playlist[]>>("/playlist");
    return res.data.data;
}

export async function getPlaylistItems(playlistId: number | string) {
    const res = await axiosInstance.get<ApiResponse<PlaylistItem[]>>(`/playlist/${playlistId}/item`);
    return res.data.data;
}

export async function createPlaylist(formData: FormData) {
    const res = await axiosInstance.post<ApiResponse<Playlist>>("/playlist/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
}

export async function addMovieToPlaylist(playlistId: number, movieId: number) {
    await axiosInstance.post("/playlist/add", { playlist_id: playlistId, movie_id: movieId });
}
