import { CATEGORIES, type Category, type NewsItem } from './newsData';

export const PAGE_SIZE = 9;
export const MOBILE_PAGE_SIZE = 3;

export interface NewsFilter {
  category: Category | null;
  topic: string | null;
}

export const filterNews = (all: NewsItem[], { category, topic }: NewsFilter): NewsItem[] =>
  [...all]
    .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt))
    .filter((item) => (!category || item.category === category) && (!topic || item.topics.includes(topic)));

export const categoriesWithItems = (all: NewsItem[]): Category[] =>
  CATEGORIES.filter((category) => all.some((item) => item.category === category));

export const topicsOf = (all: NewsItem[], category: Category): string[] =>
  [...new Set(all.filter((item) => item.category === category).flatMap((item) => item.topics))].sort((first, second) =>
    first.localeCompare(second, 'pt-BR'),
  );

export const newsStats = (all: NewsItem[]) => ({
  total: all.length,
  technologies: new Set(all.flatMap((item) => item.topics)).size,
  sources: new Set(all.map((item) => new URL(item.source.url).hostname.replace(/^www\./, ''))).size,
});

export const newsArticlePath = (id: string): string => `/novidades/${id}`;

export const findNewsItem = (all: NewsItem[], id: string | undefined): NewsItem | undefined =>
  all.find((item) => item.id === id);
