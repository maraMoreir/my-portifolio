import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../theme/theme';
import { Header } from './Header';

await vi.hoisted(async () => {
  (globalThis as unknown as { React: unknown }).React = await import('react');
});

beforeAll(() => {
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
  it('follows the order Sobre, Radar, Blog, Tecnologias, Projetos, Contato, without Admin', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    const labels = Array.from(nav.querySelectorAll('a')).map((link) => link.textContent);
    expect(labels).toEqual(['Sobre', 'Radar da Reforma', 'Blog', 'Tecnologias', 'Projetos', 'Contato']);
    expect(labels).not.toContain('IA');
  });
});

describe('Header — address', () => {
  it('shows the section in the URL when a menu item is clicked', async () => {
    const { fireEvent } = await import('@testing-library/react');
    const { useLocation } = await import('react-router-dom');
    const Spy = () => {
      const location = useLocation();
      return <output data-testid="url">{location.pathname + location.hash}</output>;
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
    fireEvent.click(Array.from(nav.querySelectorAll('a')).find((link) => link.textContent === 'Blog')!);
    expect(screen.getByTestId('url')).toHaveTextContent('/#novidades');
    fireEvent.click(Array.from(nav.querySelectorAll('a')).find((link) => link.textContent === 'Sobre')!);
    expect(screen.getByTestId('url')).toHaveTextContent('/#sobre');
  });
});
