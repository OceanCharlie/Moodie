import axiosInstance from "@/lib/axios";
import { ApiResponse, Pagination } from "@/types/api";
import { Movie, MovieDetail } from "@/types/movie";

export async function getMovies(page: number = 1, limit: number = 10) {
    const res = await axiosInstance.get<ApiResponse<Movie[]> & { pagination: Pagination }>(
        `/movie?limit=${limit}&page=${page}`
    );
    return { movies: res.data.data, pagination: res.data.pagination };
}

export async function getMovieById(id: number | string) {
    const res = await axiosInstance.get<ApiResponse<MovieDetail>>(`/movie/${id}`);
    return res.data.data;
}

export async function searchMovies(query: string) {
    const res = await axiosInstance.get<ApiResponse<Movie[]>>(`/movie/search?q=${encodeURIComponent(query)}`);
    return res.data.data;
}
