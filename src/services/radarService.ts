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

export const getRadarNews = async (take = 12): Promise<RadarNews[]> =>
  apiFetch<RadarNews[]>(`/radar?take=${take}`, { skipAuth: true });
