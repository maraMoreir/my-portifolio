import { apiFetch } from './http/httpClient';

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

/** Real totals shown above the list. */
export interface RadarStats {
  totalItems: number;
  topicsTracked: number;
  sources: number;
  lastCollectedAt: string | null;
}

export interface RadarQuery {
  q?: string;
  topic?: string;
  page: number;
  pageSize: number;
}

/** Full Radar history, newest first, paged and filterable by text and topic. */
export const searchRadarNews = async (query: RadarQuery): Promise<RadarPage> => {
  const params = new URLSearchParams({ page: String(query.page), pageSize: String(query.pageSize) });
  if (query.q?.trim()) params.set('q', query.q.trim());
  if (query.topic) params.set('topic', query.topic);
  return apiFetch<RadarPage>(`/radar/search?${params}`);
};

/** Real totals for the indicators above the list. */
export const getRadarStats = async (): Promise<RadarStats> => apiFetch<RadarStats>('/radar/stats');
