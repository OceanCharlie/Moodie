import axiosInstance from "@/lib/axios";
import { ApiResponse } from "@/types/api";
import { Review, ReviewRequest } from "@/types/review";

export async function getHomeReviews() {
    const res = await axiosInstance.get<ApiResponse<Review[]>>("/review/home");
    return res.data.data;
}

export async function getMovieReviews(movieId: number | string) {
    const res = await axiosInstance.get<ApiResponse<{ review: Review[] }>>(`/movie/review/${movieId}`);
    return res.data.data.review ?? [];
}

export async function createReview(payload: ReviewRequest) {
    const res = await axiosInstance.post<ApiResponse<Review>>("/review/create", payload);
    return res.data.data;
}

export async function upvoteReview(reviewId: number) {
    await axiosInstance.post(`/review/${reviewId}/upvote`, {});
}

export async function downvoteReview(reviewId: number) {
    await axiosInstance.post(`/review/${reviewId}/downvote`, {});
}
