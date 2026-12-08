import { describe, it, expect } from 'vitest';
import { hashForSection, sectionForHash } from './useSectionNav';

describe('section addresses', () => {
  it('uses Portuguese names in the URL', () => {
    expect(hashForSection('#hero')).toBe('sobre');
    expect(hashForSection('technologies')).toBe('tecnologias');
    expect(hashForSection('#projects')).toBe('projetos');
    expect(hashForSection('#footer')).toBe('contato');
    expect(hashForSection('#news')).toBe('novidades');
    expect(hashForSection('#radar')).toBe('radar');
  });

  it('maps the URL back to the page section', () => {
    expect(sectionForHash('#sobre')).toBe('hero');
    expect(sectionForHash('#tecnologias')).toBe('technologies');
    expect(sectionForHash('#novidades')).toBe('news');
    expect(sectionForHash('#hero')).toBe('hero');
  });
});
