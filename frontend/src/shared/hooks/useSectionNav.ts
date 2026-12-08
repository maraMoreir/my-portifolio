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

/** "#hero" or "hero" -> "sobre". */
export const hashForSection = (idOrHref: string): string => {
  const id = idOrHref.replace('#', '');
  return SECTION_HASHES[id] ?? id;
};

/** "#sobre", "sobre" or the raw id ("hero") -> "hero". */
export const sectionForHash = (hash: string): string => {
  const value = decodeURIComponent(hash.replace('#', ''));
  return HASH_SECTIONS[value] ?? value;
};

/**
 * Scrolls to a Home section. "Sobre" (#hero) is the top of the page, so it
 * goes to scroll position 0 instead of the anchor: an anchor scroll could stop
 * a few pixels short and leave the first line of the hero under the fixed menu.
 */
export const scrollToSection = (id: string, behavior: ScrollBehavior = 'smooth') => {
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
};

/**
 * Click handler for the menu links ("#hero", "#news"...). It puts the
 * section in the URL (/#sobre, /#novidades...), so each section can be shared
 * and the browser's back button returns to the previous one. The effect in
 * app/App.tsx scrolls whenever that hash changes; clicking the section that is
 * already in the URL just scrolls to it again.
 */
export const useSectionNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, onNavigate?: () => void) => {
      e.preventDefault();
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
