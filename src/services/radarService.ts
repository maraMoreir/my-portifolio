import { apiFetch, ApiError } from './http/httpClient';

/** A news link from the API's "Radar da Reforma" (only headline, source, date and a link to the original). */
export interface RadarNews {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  topics: string[];
}

export interface RadarPage {
  items: RadarNews[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface RadarQuery {
  q?: string;
  topic?: string;
  page: number;
  pageSize: number;
}

export const getRadarNews = async (take = 12): Promise<RadarNews[]> =>
  apiFetch<RadarNews[]>(`/radar?take=${take}`, { skipAuth: true });

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Pages/filters an in-memory list the same way the API's /radar/search does. */
export const pageLocally = (all: RadarNews[], { q, topic, page, pageSize }: RadarQuery): RadarPage => {
  const term = q ? normalize(q.trim()) : '';
  const filtered = all.filter(
    (n) =>
      (!term || normalize(n.title).includes(term) || normalize(n.source).includes(term)) &&
      (!topic || n.topics.includes(topic)),
  );
  const totalPages = Math.ceil(filtered.length / pageSize);
  const start = (page - 1) * pageSize;
  return { items: filtered.slice(start, start + pageSize), page, pageSize, totalItems: filtered.length, totalPages };
};

/**
 * Full Radar history, paged and filterable. Falls back to filtering the
 * latest 50 locally while the API hasn't been redeployed with /radar/search
 * (the site and the API deploy separately).
 */
export const searchRadarNews = async (query: RadarQuery): Promise<RadarPage> => {
  const params = new URLSearchParams({ page: String(query.page), pageSize: String(query.pageSize) });
  if (query.q?.trim()) params.set('q', query.q.trim());
  if (query.topic) params.set('topic', query.topic);

  try {
    return await apiFetch<RadarPage>(`/radar/search?${params}`, { skipAuth: true });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return pageLocally(await getRadarNews(50), query);
    }
    throw error;
  }
};
