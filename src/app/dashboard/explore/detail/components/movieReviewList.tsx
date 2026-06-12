'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getMovieReviews } from '@/services/review.service';
import { Review } from '@/types/review';
import { ReviewCard } from './reviewCard';

export default function MovieReviewList() {
    const { id } = useParams();
    const [reviews, setReviews] = useState<Review[]>([]);

    useEffect(() => {
        if (!id) return;
        getMovieReviews(id as string)
            .then(setReviews)
            .catch((err) => console.error('Failed to fetch reviews', err));
    }, [id]);

    return (
        <div className="space-y-4 mt-6">
            {reviews.length === 0 ? (
                <p className="text-sm text-gray-400 text-center">No reviews yet.</p>
            ) : (
                reviews.map((review) => <ReviewCard key={review.review_id} review={review} />)
            )}
        </div>
    );
}
