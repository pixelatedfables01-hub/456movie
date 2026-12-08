const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

export interface TmdbTitle {
  id: number;
  mediaType: 'movie' | 'tv';
  title: string;
  year: string;
  releaseDate: string;
  rating: number;
  voteCount: number;
  runtimeLabel: string | null;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  genres: string[];
  director: string | null;
  cast: string[];
}

export interface WatchProviderItem {
  providerId: number;
  providerName: string;
  logoUrl: string | null;
}

export interface RegionalWatchAvailability {
  country: string;
  tmdbWatchLink: string | null;
  flatrate: WatchProviderItem[];
  free: WatchProviderItem[];
  ads: WatchProviderItem[];
  rent: WatchProviderItem[];
  buy: WatchProviderItem[];
}

const MOVIE_GENRES: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

const TV_GENRES: Record<number, string> = {
  10759: 'Action & Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  10762: 'Kids',
  9648: 'Mystery',
  10763: 'News',
  10764: 'Reality',
  10765: 'Sci-Fi & Fantasy',
  10766: 'Soap',
  10767: 'Talk',
  10768: 'War & Politics',
  37: 'Western',
};

interface RawTmdbItem {
  id?: number;
  media_type?: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  vote_count?: number;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  genre_ids?: number[];
}

interface RawTmdbDetailsResponse {
  runtime?: number | null;
  episode_run_time?: number[];
  genres?: {id: number; name: string}[];
  created_by?: {name?: string}[];
  credits?: {
    cast?: {name?: string; order?: number}[];
    crew?: {name?: string; job?: string}[];
  };
}

function getApiKey(): string | null {
  const key = process.env.TMDB_API_KEY;
  return key && key.trim().length > 0 ? key.trim() : null;
}

function mapRawItem(
  raw: RawTmdbItem,
  fallbackType: 'movie' | 'tv'
): TmdbTitle | null {
  if (typeof raw.id !== 'number') return null;
  const mediaType: 'movie' | 'tv' =
    raw.media_type === 'tv'
      ? 'tv'
      : raw.media_type === 'movie'
        ? 'movie'
        : fallbackType;
  const title = (raw.title || raw.name || '').trim();
  if (!title) return null;

  const releaseDate = (raw.release_date || raw.first_air_date || '').trim();
  const year = releaseDate.length >= 4 ? releaseDate.slice(0, 4) : 'TBA';
  const genreMap = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  const genres = Array.isArray(raw.genre_ids)
    ? raw.genre_ids
        .map((id) => genreMap[id])
        .filter((g): g is string => Boolean(g))
        .slice(0, 3)
    : [];

  return {
    id: raw.id,
    mediaType,
    title,
    year,
    releaseDate,
    rating:
      typeof raw.vote_average === 'number'
        ? Math.round(raw.vote_average * 10) / 10
        : 0,
    voteCount: typeof raw.vote_count === 'number' ? raw.vote_count : 0,
    runtimeLabel: null,
    overview: (raw.overview || '').trim(),
    posterUrl: raw.poster_path
      ? `${TMDB_IMAGE_BASE}/w342${raw.poster_path}`
      : null,
    backdropUrl: raw.backdrop_path
      ? `${TMDB_IMAGE_BASE}/w1280${raw.backdrop_path}`
      : null,
    genres,
    director: null,
    cast: [],
  };
}

async function tmdbFetch<T>(
  path: string,
  params: Record<string, string> = {},
  revalidateSeconds = 3600
): Promise<T | null> {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const isBearerToken = apiKey.length > 40 || apiKey.includes('.');
  const search = new URLSearchParams({
    ...(isBearerToken ? {} : {api_key: apiKey}),
    language: 'en-US',
    ...params,
  });

  try {
    const res = await fetch(`${TMDB_BASE_URL}${path}?${search.toString()}`, {
      headers: isBearerToken
        ? {
            Authorization: `Bearer ${apiKey}`,
            Accept: 'application/json',
          }
        : {Accept: 'application/json'},
      next: {revalidate: revalidateSeconds},
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function enrichWithDetails(item: TmdbTitle): Promise<TmdbTitle> {
  const details = await tmdbFetch<RawTmdbDetailsResponse>(
    `/${item.mediaType}/${item.id}`,
    {append_to_response: 'credits'},
    3600
  );
  if (!details) return item;

  let runtimeLabel: string | null = null;
  if (item.mediaType === 'movie' && typeof details.runtime === 'number' && details.runtime > 0) {
    runtimeLabel = `${details.runtime} min`;
  } else if (
    item.mediaType === 'tv' &&
    Array.isArray(details.episode_run_time) &&
    details.episode_run_time.length > 0 &&
    details.episode_run_time[0] > 0
  ) {
    runtimeLabel = `${details.episode_run_time[0]}m / ep`;
  }

  let director: string | null = null;
  if (item.mediaType === 'movie') {
    const dirEntry = details.credits?.crew?.find(
      (c) => c.job === 'Director' && typeof c.name === 'string'
    );
    director = dirEntry?.name?.trim() || null;
  } else {
    const creator = details.created_by?.find((c) => typeof c.name === 'string');
    director = creator?.name?.trim() || null;
  }

  const cast = Array.isArray(details.credits?.cast)
    ? details.credits.cast
        .map((c) => c.name?.trim())
        .filter((name): name is string => Boolean(name))
        .slice(0, 3)
    : [];

  const genres =
    Array.isArray(details.genres) && details.genres.length > 0
      ? details.genres.map((g) => g.name).slice(0, 3)
      : item.genres;

  return {
    ...item,
    runtimeLabel,
    director,
    cast,
    genres,
  };
}

async function fetchAndEnrichList(
  path: string,
  fallbackType: 'movie' | 'tv',
  params: Record<string, string> = {},
  limit = 6
): Promise<TmdbTitle[]> {
  const data = await tmdbFetch<{results?: RawTmdbItem[]}>(path, params, 3600);
  if (!data?.results) return [];

  const baseItems = data.results
    .map((item) => mapRawItem(item, fallbackType))
    .filter((item): item is TmdbTitle => item !== null)
    .slice(0, limit);

  return Promise.all(baseItems.map((item) => enrichWithDetails(item)));
}

export async function getTrendingDiscovery(
  type: 'movie' | 'tv',
  limit = 6
): Promise<TmdbTitle[]> {
  return fetchAndEnrichList(`/trending/${type}/week`, type, {}, limit);
}

export async function getNew2026Releases(limit = 6): Promise<TmdbTitle[]> {
  const releases = await fetchAndEnrichList(
    '/discover/movie',
    'movie',
    {
      primary_release_year: '2026',
      sort_by: 'popularity.desc',
      'vote_count.gte': '20',
    },
    limit
  );
  if (releases.length > 0) return releases;
  return fetchAndEnrichList('/movie/now_playing', 'movie', {}, limit);
}

export async function getPopularTvSeries(limit = 6): Promise<TmdbTitle[]> {
  return fetchAndEnrichList('/tv/popular', 'tv', {}, limit);
}

export async function getTopRatedMovies(limit = 7): Promise<TmdbTitle[]> {
  return fetchAndEnrichList('/movie/top_rated', 'movie', {}, limit);
}

export async function searchTmdbTitles(
  query: string,
  limit = 6
): Promise<TmdbTitle[]> {
  const cleaned = query.trim();
  if (!cleaned) return [];

  const data = await tmdbFetch<{results?: RawTmdbItem[]}>(
    '/search/multi',
    {
      query: cleaned,
      include_adult: 'false',
      page: '1',
    },
    1800
  );
  if (!data?.results) return [];

  return data.results
    .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
    .map((item) =>
      mapRawItem(item, item.media_type === 'tv' ? 'tv' : 'movie')
    )
    .filter((item): item is TmdbTitle => item !== null)
    .slice(0, limit);
}

interface RawProviderEntry {
  provider_id?: number;
  provider_name?: string;
  logo_path?: string | null;
}

interface RawCountryProviders {
  link?: string;
  flatrate?: RawProviderEntry[];
  free?: RawProviderEntry[];
  ads?: RawProviderEntry[];
  rent?: RawProviderEntry[];
  buy?: RawProviderEntry[];
}

function mapProviders(list?: RawProviderEntry[]): WatchProviderItem[] {
  if (!Array.isArray(list)) return [];
  return list
    .filter(
      (p): p is RawProviderEntry & {provider_id: number; provider_name: string} =>
        typeof p.provider_id === 'number' && typeof p.provider_name === 'string'
    )
    .map((p) => ({
      providerId: p.provider_id,
      providerName: p.provider_name,
      logoUrl: p.logo_path ? `${TMDB_IMAGE_BASE}/w92${p.logo_path}` : null,
    }))
    .slice(0, 8);
}

export async function getWatchProviders(
  mediaType: 'movie' | 'tv',
  id: number,
  countryCode = 'US'
): Promise<RegionalWatchAvailability> {
  const safeCountry = /^[A-Z]{2}$/.test(countryCode) ? countryCode : 'US';
  const data = await tmdbFetch<{results?: Record<string, RawCountryProviders>}>(
    `/${mediaType}/${id}/watch/providers`,
    {},
    3600
  );

  const region = data?.results?.[safeCountry];
  return {
    country: safeCountry,
    tmdbWatchLink: region?.link ?? null,
    flatrate: mapProviders(region?.flatrate),
    free: mapProviders(region?.free),
    ads: mapProviders(region?.ads),
    rent: mapProviders(region?.rent),
    buy: mapProviders(region?.buy),
  };
}
