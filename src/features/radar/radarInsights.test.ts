import { describe, it, expect } from 'vitest';
import { newsAgency, newsImpacts, newsType } from './radarInsights';

describe('radarInsights', () => {
  it('classifies the publication type', () => {
    expect(newsType('NT 2026.001 traz IBS', ['Nota Técnica', 'IBS'])).toBe('Nota Técnica');
    expect(newsType('Ajuste SINIEF 11/2026', ['Ajuste SINIEF', 'Legislação'])).toBe('Legislação');
    expect(newsType('Sefaz comunica instabilidade na NF-e', ['NF-e'])).toBe('Comunicado');
    expect(newsType('Empresas se preparam para a CBS', ['CBS'])).toBe('Notícia');
  });

  it('finds the agency named in the headline or source', () => {
    expect(newsAgency('Receita Federal publica orientação sobre CBS', 'Portal Contábeis')).toBe('Receita Federal');
    expect(newsAgency('Nova NT do ENCAT para a NF-e', 'Fonte')).toBe('ENCAT');
    expect(newsAgency('Empresas se preparam para a CBS', 'Valor')).toBeNull();
  });

  it('estimates technical impacts from the topics', () => {
    expect(newsImpacts(['NF-e', 'Nota Técnica', 'IBS'])).toEqual([
      'Emissão e recepção de documentos fiscais',
      'Layouts XML e validações',
      'Regras de tributação',
      'Integrações com ERPs',
      'Adequações em sistemas fiscais',
    ]);
    expect(newsImpacts(['CBS'])).toEqual(['Regras de tributação']);
  });
});
