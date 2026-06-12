import axiosInstance from "@/lib/axios";
import { ApiResponse } from "@/types/api";
import { User } from "@/types/user";

export async function getUserProfile() {
    const res = await axiosInstance.get<ApiResponse<User>>("/user/profile");
    return res.data.data;
}

export async function updateUserProfile(formData: FormData) {
    const res = await axiosInstance.patch<ApiResponse<User>>("/user/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
}
