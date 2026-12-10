import { apiFetch } from './http/httpClient';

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

export interface RadarStats {
  totalItems: number;
  topicsTracked: number;
  sources: number;
  lastCollectedAt: string | null;
}

export interface RadarQuery {
  search?: string;
  topic?: string;
  page: number;
  pageSize: number;
}

export const searchRadarNews = async (query: RadarQuery): Promise<RadarPage> => {
  const params = new URLSearchParams({ page: String(query.page), pageSize: String(query.pageSize) });
  if (query.search?.trim()) params.set('q', query.search.trim());
  if (query.topic) params.set('topic', query.topic);
  return apiFetch<RadarPage>(`/radar/search?${params}`);
};

export const getRadarStats = async (): Promise<RadarStats> => apiFetch<RadarStats>('/radar/stats');
