import { CATEGORIES, type Category, type NewsItem } from './newsData';

export const PAGE_SIZE = 9;
/** Cards per page on phones. */
export const MOBILE_PAGE_SIZE = 3;

export interface NewsFilter {
  category: Category | null;
  topic: string | null;
}

/** Newest first, then filtered by category and, inside it, by technology. */
export const filterNews = (all: NewsItem[], { category, topic }: NewsFilter): NewsItem[] =>
  [...all]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .filter((n) => (!category || n.category === category) && (!topic || n.topics.includes(topic)));

/** Categories that have at least one item, in the order of the Tecnologias section. */
export const categoriesWithItems = (all: NewsItem[]): Category[] =>
  CATEGORIES.filter((c) => all.some((n) => n.category === c));

/** Technologies mentioned by the items of a category, alphabetically. */
export const topicsOf = (all: NewsItem[], category: Category): string[] =>
  [...new Set(all.filter((n) => n.category === category).flatMap((n) => n.topics))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );

export const newsStats = (all: NewsItem[]) => ({
  total: all.length,
  technologies: new Set(all.flatMap((n) => n.topics)).size,
  sources: new Set(all.map((n) => new URL(n.source.url).hostname.replace(/^www\./, ''))).size,
});

/** URL of an item's article page. */
export const newsArticlePath = (id: string): string => `/novidades/${id}`;

/** The item with this id (the article page's slug), if any. */
export const findNewsItem = (all: NewsItem[], id: string | undefined): NewsItem | undefined =>
  all.find((n) => n.id === id);
