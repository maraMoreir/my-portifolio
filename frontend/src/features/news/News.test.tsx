import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { MemoryRouter } from 'react-router-dom';
import { theme } from '../../theme/theme';
import { NewsArticle } from './NewsArticle';
import { News } from './News';
import { CATEGORIES, NEWS_ITEMS, type NewsItem } from './newsData';
import { filterNews, PAGE_SIZE } from './newsUtils';
import { TECH_CATEGORIES } from '../about/technologiesData';

await vi.hoisted(async () => {
  (globalThis as { React?: unknown }).React = await import('react');
});

class NoopIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);
window.scrollTo = vi.fn() as typeof window.scrollTo;
vi.mock('../../shared/animations/FadeInWhenVisible', () => ({
  FadeInWhenVisible: ({ children }: { children: unknown }) => children,
}));

const item = (id: string, category: NewsItem['category'], topics: string[], publishedAt: string): NewsItem => ({
  id,
  title: `Título ${id}`,
  category,
  topics,
  publishedAt,
  summary: [`Resumo ${id}`],
  highlights: [`Ponto ${id}`],
  article: [{ heading: `Seção ${id}`, paragraphs: [`Artigo ${id}`] }],
  source: { name: `Fonte ${id}`, url: `https://exemplo.dev/${id}` },
});

const renderNews = (items?: NewsItem[]) =>
  render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <News items={items} />
      </ThemeProvider>
    </MemoryRouter>,
  );

const renderArticle = (id: string, items: NewsItem[]) =>
  render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <NewsArticle id={id} items={items} />
      </ThemeProvider>
    </MemoryRouter>,
  );

describe('news data', () => {
  it('uses the technology names of the Tecnologias section', () => {
    const known = new Set(TECH_CATEGORIES.flatMap((category) => category.techs));
    const unknown = NEWS_ITEMS.flatMap((newsItem) => newsItem.topics).filter((topic) => !known.has(topic));
    expect(unknown).toEqual([]);
  });

  it('every item has a summary, main points, an article, a known category and an https source', () => {
    for (const newsItem of NEWS_ITEMS) {
      expect(newsItem.summary.length).toBeGreaterThan(0);
      expect(newsItem.highlights.length).toBeGreaterThan(0);
      expect(newsItem.article.length).toBeGreaterThan(1);
      for (const section of newsItem.article) {
        expect(section.heading.trim()).not.toBe('');
        expect(section.paragraphs.length).toBeGreaterThan(0);
      }
      expect(newsItem.id).toMatch(/^[a-z0-9-]+$/);
      expect(CATEGORIES).toContain(newsItem.category);
      expect(newsItem.topics.length).toBeGreaterThan(0);
      expect(new URL(newsItem.source.url).protocol).toBe('https:');
      for (const reference of newsItem.references ?? []) {
        expect(new URL(reference.url).protocol).toBe('https:');
      }
      expect(newsItem.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('ids are unique', () => {
    expect(new Set(NEWS_ITEMS.map((newsItem) => newsItem.id)).size).toBe(NEWS_ITEMS.length);
  });
});

describe('filterNews', () => {
  const all = [
    item('a', 'Backend', ['C#'], '2026-01-01'),
    item('b', 'Frontend', ['React'], '2026-03-01'),
    item('c', 'Backend', ['.NET', 'C#'], '2026-02-01'),
  ];

  it('sorts newest first', () => {
    expect(filterNews(all, { category: null, topic: null }).map((newsItem) => newsItem.id)).toEqual(['b', 'c', 'a']);
  });

  it('filters by category and technology', () => {
    expect(filterNews(all, { category: 'Backend', topic: null }).map((newsItem) => newsItem.id)).toEqual(['c', 'a']);
    expect(filterNews(all, { category: 'Backend', topic: '.NET' }).map((newsItem) => newsItem.id)).toEqual(['c']);
  });
});

describe('News', () => {
  it('shows the summary and ends the card with the source', () => {
    renderNews([item('a', 'Backend', ['C#'], '2026-01-01')]);
    const card = screen.getByRole('article');
    expect(within(card).getByText('Resumo a')).toBeInTheDocument();
    const link = within(card).getByRole('link', { name: /Fonte a/ });
    expect(link).toHaveAttribute('href', 'https://exemplo.dev/a');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('the card links to the article page', () => {
    renderNews([{ ...item('a', 'Backend', ['C#'], '2026-01-01'), summary: ['Primeiro', 'Segundo'] }]);
    expect(screen.getByText('Primeiro')).toBeInTheDocument();
    expect(screen.queryByText('Segundo')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Título a' })).toHaveAttribute('href', '/novidades/a');
  });

  it('filters by category, then by technology', () => {
    renderNews([
      item('a', 'Backend', ['C#'], '2026-01-01'),
      item('b', 'Frontend', ['React'], '2026-03-01'),
      item('c', 'Backend', ['.NET'], '2026-02-01'),
    ]);
    expect(screen.getAllByRole('article')).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Backend' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.queryByText('Título b')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '.NET' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('Título c')).toBeInTheDocument();
    expect(screen.getByText('1 artigo encontrado')).toBeInTheDocument();
  });

  it('paginates when there are more items than fit on a page', () => {
    const many = Array.from({ length: PAGE_SIZE + 2 }, (_, index) =>
      item(`n${index}`, 'Backend', ['C#'], `2026-01-${String(index + 1).padStart(2, '0')}`),
    );
    Element.prototype.scrollIntoView = vi.fn();
    renderNews(many);
    expect(screen.getAllByRole('article')).toHaveLength(PAGE_SIZE);
    fireEvent.click(screen.getByRole('button', { name: 'Próxima página' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('uses the real items by default', () => {
    renderNews();
    expect(screen.getByText(new RegExp(`^${NEWS_ITEMS.length} artigos`))).toBeInTheDocument();
  });
});

describe('NewsArticle', () => {
  it('shows the full article and ends with the official source', () => {
    renderArticle('a', [{ ...item('a', 'Backend', ['C#'], '2026-01-01'), summary: ['Primeiro', 'Segundo'] }]);
    expect(screen.getByRole('heading', { level: 1, name: 'Título a' })).toBeInTheDocument();
    expect(screen.getByText('Segundo')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Seção a' })).toBeInTheDocument();
    expect(screen.getByText('Artigo a')).toBeInTheDocument();
    expect(screen.getByText('Ponto a')).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    const source = links[links.length - 1];
    expect(source).toHaveAttribute('href', 'https://exemplo.dev/a');
    expect(screen.getByRole('link', { name: /Voltar para o Blog/ })).toHaveAttribute('href', '/#novidades');
  });

  it('lists the references before the official source', () => {
    renderArticle('a', [
      { ...item('a', 'Backend', ['C#'], '2026-01-01'), references: [{ name: 'Referência a', url: 'https://exemplo.dev/ref' }] },
    ]);
    expect(screen.getByRole('heading', { level: 2, name: 'Referências' })).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    expect(links[links.length - 2]).toHaveAttribute('href', 'https://exemplo.dev/ref');
    expect(links[links.length - 1]).toHaveAttribute('href', 'https://exemplo.dev/a');
  });

  it('says so when the item does not exist', () => {
    renderArticle('missing', [item('a', 'Backend', ['C#'], '2026-01-01')]);
    expect(screen.getByText('Este artigo não foi encontrado.')).toBeInTheDocument();
  });
});
