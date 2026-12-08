import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { theme } from '../../theme/theme';
import { NovidadePage } from '../../pages/NovidadePage';
import { Novidades } from './Novidades';
import { CATEGORIES, NOVIDADES, type Novidade } from './novidadesData';
import { filterNovidades, PAGE_SIZE } from './novidadesUtils';
import { TECH_CATEGORIES } from '../about/technologiesData';

// styled-components' test build expects a global React (see RadarReforma.test.tsx).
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

const item = (id: string, category: Novidade['category'], topics: string[], publishedAt: string): Novidade => ({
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

const renderNovidades = (items?: Novidade[]) =>
  render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <Novidades items={items} />
      </ThemeProvider>
    </MemoryRouter>,
  );

const renderPage = (path: string, items: Novidade[]) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider theme={theme}>
        <Routes>
          <Route path="/novidades/:id" element={<NovidadePage items={items} />} />
        </Routes>
      </ThemeProvider>
    </MemoryRouter>,
  );

describe('dados das Novidades', () => {
  it('usa os nomes de tecnologia da seção Tecnologias', () => {
    const known = new Set(TECH_CATEGORIES.flatMap((c) => c.techs));
    const unknown = NOVIDADES.flatMap((n) => n.topics).filter((t) => !known.has(t));
    expect(unknown).toEqual([]);
  });

  it('cada item tem resumo, pontos, categoria conhecida e fonte https', () => {
    for (const n of NOVIDADES) {
      expect(n.summary.length).toBeGreaterThan(0);
      expect(n.highlights.length).toBeGreaterThan(0);
      expect(n.article.length).toBeGreaterThan(1);
      for (const section of n.article) {
        expect(section.heading.trim()).not.toBe('');
        expect(section.paragraphs.length).toBeGreaterThan(0);
      }
      expect(n.id).toMatch(/^[a-z0-9-]+$/);
      expect(CATEGORIES).toContain(n.category);
      expect(n.topics.length).toBeGreaterThan(0);
      expect(new URL(n.source.url).protocol).toBe('https:');
      expect(n.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('ids são únicos', () => {
    expect(new Set(NOVIDADES.map((n) => n.id)).size).toBe(NOVIDADES.length);
  });
});

describe('filterNovidades', () => {
  const all = [
    item('a', 'Backend', ['C#'], '2026-01-01'),
    item('b', 'Frontend', ['React'], '2026-03-01'),
    item('c', 'Backend', ['.NET', 'C#'], '2026-02-01'),
  ];

  it('ordena da mais nova para a mais antiga', () => {
    expect(filterNovidades(all, { category: null, topic: null }).map((n) => n.id)).toEqual(['b', 'c', 'a']);
  });

  it('filtra por categoria e tecnologia', () => {
    expect(filterNovidades(all, { category: 'Backend', topic: null }).map((n) => n.id)).toEqual(['c', 'a']);
    expect(filterNovidades(all, { category: 'Backend', topic: '.NET' }).map((n) => n.id)).toEqual(['c']);
  });
});

describe('Novidades', () => {
  it('mostra o resumo e termina o card com a fonte', () => {
    renderNovidades([item('a', 'Backend', ['C#'], '2026-01-01')]);
    const card = screen.getByRole('article');
    expect(within(card).getByText('Resumo a')).toBeInTheDocument();
    const link = within(card).getByRole('link', { name: /Fonte a/ });
    expect(link).toHaveAttribute('href', 'https://exemplo.dev/a');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('o card leva para a página do artigo', () => {
    renderNovidades([{ ...item('a', 'Backend', ['C#'], '2026-01-01'), summary: ['Primeiro', 'Segundo'] }]);
    expect(screen.getByText('Primeiro')).toBeInTheDocument();
    expect(screen.queryByText('Segundo')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Título a' })).toHaveAttribute('href', '/novidades/a');
  });

  it('filtra por categoria e depois por tecnologia', () => {
    renderNovidades([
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
    expect(screen.getByText('1 novidade encontrada')).toBeInTheDocument();
  });

  it('pagina quando há mais itens que cabem numa página', () => {
    const many = Array.from({ length: PAGE_SIZE + 2 }, (_, i) =>
      item(`n${i}`, 'Backend', ['C#'], `2026-01-${String(i + 1).padStart(2, '0')}`),
    );
    Element.prototype.scrollIntoView = vi.fn();
    renderNovidades(many);
    expect(screen.getAllByRole('article')).toHaveLength(PAGE_SIZE);
    fireEvent.click(screen.getByRole('button', { name: 'Próxima página' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('usa os itens reais por padrão', () => {
    renderNovidades();
    expect(screen.getByText(String(NOVIDADES.length))).toBeInTheDocument();
  });
});

describe('NovidadePage', () => {
  it('mostra o artigo completo e termina com a fonte oficial', () => {
    renderPage('/novidades/a', [{ ...item('a', 'Backend', ['C#'], '2026-01-01'), summary: ['Primeiro', 'Segundo'] }]);
    expect(screen.getByRole('heading', { level: 1, name: 'Título a' })).toBeInTheDocument();
    expect(screen.getByText('Segundo')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Seção a' })).toBeInTheDocument();
    expect(screen.getByText('Artigo a')).toBeInTheDocument();
    expect(screen.getByText('Ponto a')).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    const source = links[links.length - 1];
    expect(source).toHaveAttribute('href', 'https://exemplo.dev/a');
    expect(screen.getByRole('link', { name: /Voltar para Novidades/ })).toHaveAttribute('href', '/#novidades');
  });

  it('avisa quando a novidade não existe', () => {
    renderPage('/novidades/nao-existe', [item('a', 'Backend', ['C#'], '2026-01-01')]);
    expect(screen.getByText('Esta novidade não foi encontrada.')).toBeInTheDocument();
  });
});
