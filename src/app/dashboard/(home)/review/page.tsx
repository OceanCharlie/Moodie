'use client';

import { useEffect, useState } from "react";
import { Review } from "@/types/review";
import { getHomeReviews } from "@/services/review.service";
import { ReviewCard } from "./components/review-card";
import ReviewForm from "./components/reviewForm";

export default function ReviewListPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [showForm, setShowForm] = useState(false);

    const fetchData = async () => {
        try {
            const data = await getHomeReviews();
            setReviews(data);
        } catch (err) {
            console.error("Failed to fetch reviews", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <main className="flex-1 p-8 overflow-y-auto -mt-10">
            <div className="p-8 pt-0 w-[864px] mx-auto rounded-xl">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex gap-4">
                        <button
                            style={{ background: "linear-gradient(180deg, #3C2773 0%, #844DD4 100%)" }}
                            className="text-white px-6 py-2 rounded-full"
                        >
                            For You
                        </button>
                        <button className="bg-white text-purple-600 px-6 py-2 rounded-full border border-purple-600">
                            🔥 Trending
                        </button>
                    </div>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        style={{ background: "linear-gradient(180deg, #3C2773 0%, #844DD4 100%)" }}
                        className="text-white px-6 py-2 rounded-full"
                    >
                        + Add Review
                    </button>
                </div>

                {showForm && (
                    <div className="mb-8">
                        <ReviewForm onSuccess={() => { setShowForm(false); fetchData(); }} />
                    </div>
                )}

                <div className="flex flex-col space-y-6">
                    {reviews.map((review) => (
                        <ReviewCard key={review.review_id} review={review} />
                    ))}
                </div>
            </div>
        </main>
    );
}
