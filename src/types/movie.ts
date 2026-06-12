export interface Movie {
    id: number;
    name: string;
    poster: string;
}

export interface MovieDetail extends Movie {
    overview: string;
    release_date: string;
    rating: number;
    genres: string[];
}
