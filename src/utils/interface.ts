export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Movie {
  overview: string;
  vote_average: number;
  genres: { id: number; name: string }[];
}