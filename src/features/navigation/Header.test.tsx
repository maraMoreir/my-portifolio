import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../theme/theme';
import { Header } from './Header';
import { useAuth } from '../auth/hooks';

vi.mock('../auth/hooks');

// styled-components 6.3 checks a global `React` while its module loads; the
// app gets it from the JSX runtime, but in jsdom it has to be set up front.
await vi.hoisted(async () => {
  (globalThis as unknown as { React: unknown }).React = await import('react');
});

const mockedUseAuth = vi.mocked(useAuth);

const baseAuth = {
  user: null,
  error: null,
  isLoading: false,
  login: vi.fn(),
  logout: vi.fn(),
};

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

describe('Header — aba Admin', () => {
  it('leva ao login quando não está logada', () => {
    mockedUseAuth.mockReturnValue({ ...baseAuth, isAuthenticated: false });
    renderHeader();
    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('href', '/admin/login');
  });

  it('leva direto ao painel quando já está logada', () => {
    mockedUseAuth.mockReturnValue({ ...baseAuth, isAuthenticated: true });
    renderHeader();
    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('href', '/admin');
  });

  it('fica marcada como ativa dentro da área admin', () => {
    mockedUseAuth.mockReturnValue({ ...baseAuth, isAuthenticated: true });
    renderHeader('/admin/posts/new');
    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('aria-current', 'page');
  });
});

describe('Header — menu', () => {
  it('segue a ordem Início, Radar, Tecnologias, Blog e Contato', () => {
    mockedUseAuth.mockReturnValue({ ...baseAuth, isAuthenticated: false });
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    const labels = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(labels.slice(0, 5)).toEqual(['Início', 'Radar da Reforma', 'Tecnologias', 'Blog', 'Contato']);
    expect(labels).not.toContain('Projetos');
    expect(labels).not.toContain('IA');
  });
});
