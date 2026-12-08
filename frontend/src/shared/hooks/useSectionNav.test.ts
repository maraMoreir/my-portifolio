import { describe, it, expect } from 'vitest';
import { hashForSection, sectionForHash } from './useSectionNav';

describe('endereço das seções', () => {
  it('usa nomes em português na URL', () => {
    expect(hashForSection('#hero')).toBe('sobre');
    expect(hashForSection('technologies')).toBe('tecnologias');
    expect(hashForSection('#projects')).toBe('projetos');
    expect(hashForSection('#footer')).toBe('contato');
    expect(hashForSection('#novidades')).toBe('novidades');
    expect(hashForSection('#radar')).toBe('radar');
  });

  it('volta da URL para a seção da página', () => {
    expect(sectionForHash('#sobre')).toBe('hero');
    expect(sectionForHash('#tecnologias')).toBe('technologies');
    expect(sectionForHash('#novidades')).toBe('novidades');
    expect(sectionForHash('#hero')).toBe('hero');
  });
});
