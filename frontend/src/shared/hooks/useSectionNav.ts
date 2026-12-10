import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Address shown in the URL for each Home section (section id -> hash). The
 * section ids in the code are in English; the URL stays in Portuguese, like
 * the menu the visitor sees: /#sobre, /#novidades, /#tecnologias...
 * Sections not listed use their own id.
 */
const SECTION_HASHES: Record<string, string> = {
  hero: 'sobre',
  news: 'novidades',
  technologies: 'tecnologias',
  projects: 'projetos',
  footer: 'contato',
};

const HASH_SECTIONS: Record<string, string> = Object.fromEntries(
  Object.entries(SECTION_HASHES).map(([id, hash]) => [hash, id]),
);

export const hashForSection = (idOrHref: string): string => {
  const id = idOrHref.replace('#', '');
  return SECTION_HASHES[id] ?? id;
};

export const sectionForHash = (hash: string): string => {
  const value = decodeURIComponent(hash.replace('#', ''));
  return HASH_SECTIONS[value] ?? value;
};

export const scrollToSection = (id: string, behavior: ScrollBehavior = 'smooth') => {
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
};

export const useSectionNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string, onNavigate?: () => void) => {
      event.preventDefault();
      const id = href.replace('#', '');
      const hash = `#${hashForSection(id)}`;

      if (location.pathname === '/' && location.hash === hash) {
        scrollToSection(id);
      } else {
        navigate(`/${hash}`);
      }

      onNavigate?.();
    },
    [location.pathname, location.hash, navigate],
  );
};
