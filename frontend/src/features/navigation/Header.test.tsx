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
  it('follows the order Sobre, Radar, Novidades, Tecnologias, Projetos, Contato, without Blog or Admin', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    const labels = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(labels).toEqual(['Sobre', 'Radar da Reforma', 'Novidades', 'Tecnologias', 'Projetos', 'Contato']);
    expect(labels).not.toContain('IA');
  });
});

describe('Header — address', () => {
  it('shows the section in the URL when a menu item is clicked', async () => {
    const { fireEvent } = await import('@testing-library/react');
    const { useLocation } = await import('react-router-dom');
    const Spy = () => {
      const l = useLocation();
      return <output data-testid="url">{l.pathname + l.hash}</output>;
    };
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider theme={theme}>
          <Header />
          <Spy />
        </ThemeProvider>
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    fireEvent.click(Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === 'Novidades')!);
    expect(screen.getByTestId('url')).toHaveTextContent('/#novidades');
    fireEvent.click(Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === 'Sobre')!);
    expect(screen.getByTestId('url')).toHaveTextContent('/#sobre');
  });
});
