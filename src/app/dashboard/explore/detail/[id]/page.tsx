'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getMovieById } from '@/services/movie.service';
import { MovieDetail } from '@/types/movie';
import AddToWatchlist from '../components/addToWatchlist';
import MovieReviewList from '../components/movieReviewList';

export default function MovieDetailPage() {
    const { id } = useParams();
    const [movie, setMovie] = useState<MovieDetail | null>(null);

    useEffect(() => {
        if (!id) return;
        getMovieById(id as string)
            .then(setMovie)
            .catch((err) => console.error('Failed to fetch movie details', err));
    }, [id]);

    if (!movie) return <div className="p-8" />;

    return (
        <div className="p-8 -mt-10">
            <div
                style={{ background: 'linear-gradient(180deg, #3C2773 0%, #844DD4 100%)' }}
                className="relative flex gap-8 p-6 rounded-xl text-white"
            >
                <div className="absolute top-[-160px] right-[-130px] w-[600px] h-[650px] bg-white/10 rounded-full rotate-45" />
                <div className="absolute bottom-[-100px] left-[-120px] w-[500px] h-[400px] bg-white/10 rounded-full" />
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster}`}
                    alt={movie.name}
                    className="w-60 h-auto rounded-xl shadow-lg"
                />
                <div className="flex flex-col gap-5">
                    <h1 className="text-3xl font-bold">{movie.name}</h1>
                    <AddToWatchlist />
                    <div className="text-sm space-y-3 mt-2">
                        <p><strong>Genre:</strong>{' '}
                            {movie.genres?.length > 0 ? movie.genres.join(', ') : 'Unknown'}
                        </p>
                        <p><strong>Release Year:</strong> {movie.release_date}</p>
                        <p><strong>Overview:</strong> {movie.overview || 'n/a'}</p>
                    </div>
                </div>
            </div>
            <MovieReviewList />
        </div>
    );
}
