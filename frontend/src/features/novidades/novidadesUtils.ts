import { CATEGORIES, type Category, type Novidade } from './novidadesData';

export const PAGE_SIZE = 9;

export interface NovidadesFilter {
  category: Category | null;
  topic: string | null;
}

/** Newest first, then filtered by category and, inside it, by technology. */
export const filterNovidades = (all: Novidade[], { category, topic }: NovidadesFilter): Novidade[] =>
  [...all]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .filter((n) => (!category || n.category === category) && (!topic || n.topics.includes(topic)));

/** Categories that have at least one item, in the order of the Tecnologias section. */
export const categoriesWithItems = (all: Novidade[]): Category[] =>
  CATEGORIES.filter((c) => all.some((n) => n.category === c));

/** Technologies mentioned by the items of a category, alphabetically. */
export const topicsOf = (all: Novidade[], category: Category): string[] =>
  [...new Set(all.filter((n) => n.category === category).flatMap((n) => n.topics))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );

export const novidadesStats = (all: Novidade[]) => ({
  total: all.length,
  technologies: new Set(all.flatMap((n) => n.topics)).size,
  sources: new Set(all.map((n) => new URL(n.source.url).hostname.replace(/^www\./, ''))).size,
});

/** URL of an item's article page. */
export const novidadePath = (id: string): string => `/novidades/${id}`;

/** The item with this id (the article page's slug), if any. */
export const findNovidade = (all: Novidade[], id: string | undefined): Novidade | undefined =>
  all.find((n) => n.id === id);
