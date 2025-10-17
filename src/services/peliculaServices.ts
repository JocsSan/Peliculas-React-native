// src/services/postservices.ts
import apiClient from "../api/apiClient";
import { Movie, MovieDetails, PaginatedResponse } from "../utils/interface";
import { storageService } from "./storageService";

export class PeliculaServices {

    getPopularMovies = async (page: number): Promise<PaginatedResponse<Movie>> => {
        return apiClient.get<PaginatedResponse<Movie>>(`movie/popular?page=${page}`);
    };

    getMovieDetails = async (id: number): Promise<MovieDetails> => {
        return apiClient.get<MovieDetails>(`movie/${id}`);
    };

    searchMovies = async (query: string, page: number = 1): Promise<PaginatedResponse<Movie>> => {
        if (!query) {
        return { page: 1, results: [], total_pages: 1, total_results: 0 };
        }
        const res = await apiClient.get<PaginatedResponse<Movie>>(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
        return res;
    };
    
}

export const peliculaService = new PeliculaServices();