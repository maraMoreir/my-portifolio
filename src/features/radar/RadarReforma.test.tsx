import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../theme/theme';
import { RadarReforma } from './RadarReforma';
import { getRadarStats, searchRadarNews, type RadarNews } from '../../services/radarService';
import { pageList } from './radarUtils';

// styled-components' test build expects a global React (no other test in
// this repo renders a styled component yet), so expose it before imports run.
await vi.hoisted(async () => {
  (globalThis as { React?: unknown }).React = await import('react');
});

// framer-motion's whileInView (used by SectionTitle) needs this; jsdom has none.
class NoopIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);

vi.mock('../../config/env', () => ({ env: { hasApi: true, apiBaseUrl: '/api' } }));
vi.mock('../../services/radarService', () => ({ searchRadarNews: vi.fn(), getRadarStats: vi.fn() }));
vi.mock('../../shared/animations/FadeInWhenVisible', () => ({
  // Plain pass-through: framer-motion's in-view animation never fires in jsdom.
  FadeInWhenVisible: ({ children }: { children: unknown }) => children,
}));

const mockedSearch = vi.mocked(searchRadarNews);
const mockedStats = vi.mocked(getRadarStats);

const news = (id: string, title: string): RadarNews => ({
  id,
  title,
  url: `https://example.com/${id}`,
  source: 'Contábeis',
  publishedAt: '2026-12-03T14:30:00Z',
  topics: ['NF-e'],
});

const pageOf = (items: RadarNews[], page = 1, totalPages = 1, totalItems = items.length) => ({
  items,
  page,
  pageSize: 9,
  totalItems,
  totalPages,
});

const renderRadar = () =>
  render(
    <ThemeProvider theme={theme}>
      <RadarReforma />
    </ThemeProvider>,
  );

describe('RadarReforma', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockedStats.mockResolvedValue({ totalItems: 120, topicsTracked: 18, sources: 25, lastCollectedAt: '2026-12-06T15:00:00Z' });
  });

  it('lists each news item linking to the original article in a new tab', async () => {
    mockedSearch.mockResolvedValue(
      pageOf([
        { ...news('1', 'Nota Técnica traz IBS e CBS na NF-e'), url: 'https://example.com/noticia', topics: ['NF-e', 'Nota Técnica'] },
      ]),
    );

    renderRadar();

    const link = await screen.findByRole('link', { name: /Nota Técnica traz IBS e CBS na NF-e/ });
    expect(link).toHaveAttribute('href', 'https://example.com/noticia');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText(/Contábeis · Publicado em 3 de dezembro de 2026/)).toBeInTheDocument();
    expect(screen.getAllByText('Nota Técnica')).toHaveLength(2); // type badge + topic tag
    expect(screen.getByText('Layouts XML e validações')).toBeInTheDocument();
  });

  it('shows a friendly message when the API fails', async () => {
    mockedSearch.mockRejectedValue(new Error('offline'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    renderRadar();

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar as notícias');
  });

  it('pages through the history', async () => {
    mockedSearch.mockImplementation(async ({ page }) =>
      pageOf([news(`p${page}`, `Notícia da página ${page}`)], page, 3, 27),
    );
    Element.prototype.scrollIntoView = vi.fn();

    renderRadar();

    expect(await screen.findByText('Notícia da página 1')).toBeInTheDocument();
    expect(screen.getByText(/27 notícias no histórico · página 1 de 3/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '2' }));
    expect(await screen.findByText('Notícia da página 2')).toBeInTheDocument();
    expect(mockedSearch).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2, pageSize: 9 }));
  });

  it('searches by text and filters by topic', async () => {
    mockedSearch.mockResolvedValue(pageOf([news('1', 'Split payment na NFS-e')]));

    renderRadar();
    await screen.findByText('Split payment na NFS-e');

    fireEvent.change(screen.getByRole('searchbox', { name: /Buscar notícias/ }), { target: { value: 'split' } });
    await waitFor(() => expect(mockedSearch).toHaveBeenLastCalledWith(expect.objectContaining({ q: 'split', page: 1 })));

    fireEvent.click(screen.getByRole('button', { name: 'CT-e' }));
    await waitFor(() =>
      expect(mockedSearch).toHaveBeenLastCalledWith(expect.objectContaining({ q: 'split', topic: 'CT-e', page: 1 })),
    );
  });
});

describe('RadarReforma — cabeçalho e filtros', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockedStats.mockResolvedValue({ totalItems: 120, topicsTracked: 18, sources: 25, lastCollectedAt: '2026-12-06T15:00:00Z' });
    mockedSearch.mockResolvedValue(pageOf([news('1', 'BP-e muda')]));
  });

  it('shows the real indicators from the API', async () => {
    renderRadar();
    const indicators = await screen.findByLabelText('Indicadores do Radar');
    expect(indicators).toHaveTextContent('120');
    expect(indicators).toHaveTextContent('Publicações monitoradas');
    expect(indicators).toHaveTextContent('18');
    expect(indicators).toHaveTextContent('25');
  });

  it('BP-e filters all its modalities and can be refined', async () => {
    renderRadar();
    await screen.findByText('BP-e muda');

    fireEvent.click(screen.getByRole('button', { name: 'BP-e' }));
    await waitFor(() =>
      expect(mockedSearch).toHaveBeenLastCalledWith(expect.objectContaining({ topic: 'BP-e,BP-e TM,BP-e TA' })),
    );

    fireEvent.click(screen.getByRole('button', { name: 'BP-e TM' }));
    await waitFor(() => expect(mockedSearch).toHaveBeenLastCalledWith(expect.objectContaining({ topic: 'BP-e TM' })));
    expect(screen.getByRole('button', { name: 'BP-e' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('pageList', () => {
  it('shows every page when there are few', () => {
    expect(pageList(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('collapses distant pages into gaps', () => {
    expect(pageList(6, 20)).toEqual([1, null, 5, 6, 7, null, 20]);
    expect(pageList(1, 20)).toEqual([1, 2, null, 20]);
  });
});
