const PAGE_SIZE = 12;
const TMDB_API_KEY = '79b28cd260e55d69a3b20570a16bb017';
const TMDB_API_URL = 'https://api.themoviedb.org/3/search/movie';

function mapMovie(movie) {
  return {
    title: movie?.title || 'Untitled movie',
    poster_path: movie?.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
    release_date: movie?.release_date || 'N/A',
    description: movie?.overview || 'Movie from TMDB.',
    imdb_id: movie?.id ?? null,
  };
}

export async function searchMovies(query, page = 1, signal) {
  const trimmedQuery = String(query).trim();
  const searchQuery = trimmedQuery || 'movie';
  const url = `${TMDB_API_URL}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(searchQuery)}&page=${Math.max(1, page)}&include_adult=false`;

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error('Unable to reach movie API.');
    }

    const data = await response.json();
    const rawResults = Array.isArray(data.results) ? data.results : [];
    const results = rawResults.slice(0, PAGE_SIZE).map(mapMovie);
    const totalPages = Math.max(1, Math.ceil(Math.min(Number(data.total_results || 0), 100) / PAGE_SIZE));
    const pageNumber = Math.min(Math.max(1, page), totalPages);
    const pagedResults = results.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);

    return { results: pagedResults, total_pages: totalPages };
  } catch (error) {
    if (signal?.aborted) {
      throw new Error('Search was cancelled.');
    }
    throw error;
  }
}
