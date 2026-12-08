import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../theme/theme';
import { Header } from './Header';

// styled-components 6.3 checks a global `React` while its module loads; the
// app gets it from the JSX runtime, but in jsdom it has to be set up front.
await vi.hoisted(async () => {
  (globalThis as unknown as { React: unknown }).React = await import('react');
});

beforeAll(() => {
  // jsdom doesn't ship IntersectionObserver (used for the active-section highlight).
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
});

const renderHeader = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider theme={theme}>
        <Header />
      </ThemeProvider>
    </MemoryRouter>,
  );

describe('Header — menu', () => {
  it('segue a ordem Sobre, Radar, Novidades, Tecnologias, Projetos e Contato, sem Blog nem Admin', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    const labels = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(labels).toEqual(['Sobre', 'Radar da Reforma', 'Novidades', 'Tecnologias', 'Projetos', 'Contato']);
    expect(labels).not.toContain('IA');
  });
});
