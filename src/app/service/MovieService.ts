import { Movie } from '@/app/types/Movie';
import { RequestOptions, apiRequest } from './ApiRequest';



export async function searchMovies(
  title: string = '',
  genre: string = '',
  options?: RequestOptions
): Promise<Movie[]> {
  const query: Record<string, string> = {
    title_like: title,
  };

  if (genre) {
    query.genres_like = genre;
  }

  return apiRequest<Movie[]>('movies', query, options);
}

export const getMovieById = async (id: string): Promise<Movie> => {
  return apiRequest(`movies/${encodeURIComponent(id)}`);
};

export const getFeaturedMovies = async (id: string): Promise<Movie> => {
  return apiRequest(`featured/${id}`);
};

export const getMoviesByGenre = async (
  genre: string,
  options?: RequestOptions
): Promise<Movie[]> => {
  return apiRequest(
    'movies',
    { genres_like: encodeURIComponent(genre) },
    options
  );
};