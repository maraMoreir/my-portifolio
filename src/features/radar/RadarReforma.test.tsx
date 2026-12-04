import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../theme/theme';
import { RadarReforma } from './RadarReforma';
import { getRadarNews } from '../../services/radarService';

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
vi.mock('../../services/radarService', () => ({ getRadarNews: vi.fn() }));
vi.mock('../../shared/animations/FadeInWhenVisible', () => ({
  // Plain pass-through: framer-motion's in-view animation never fires in jsdom.
  FadeInWhenVisible: ({ children }: { children: unknown }) => children,
}));

const mockedGetRadarNews = vi.mocked(getRadarNews);

const renderRadar = () =>
  render(
    <ThemeProvider theme={theme}>
      <RadarReforma />
    </ThemeProvider>,
  );

describe('RadarReforma', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('lists each news item linking to the original article in a new tab', async () => {
    mockedGetRadarNews.mockResolvedValue([
      {
        id: '1',
        title: 'Nota Técnica traz IBS e CBS na NF-e',
        url: 'https://example.com/noticia',
        source: 'Contábeis',
        publishedAt: '2026-12-03T14:30:00Z',
        topics: ['NF-e', 'Nota Técnica'],
      },
    ]);

    renderRadar();

    const link = await screen.findByRole('link', { name: /Nota Técnica traz IBS e CBS na NF-e/ });
    expect(link).toHaveAttribute('href', 'https://example.com/noticia');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText(/Contábeis · 3 de dezembro de 2026/)).toBeInTheDocument();
  });

  it('shows a friendly message when the API fails', async () => {
    mockedGetRadarNews.mockRejectedValue(new Error('offline'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    renderRadar();

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar as notícias');
  });
});
