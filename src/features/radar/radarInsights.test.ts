import { describe, it, expect } from 'vitest';
import { impactLevel, isNewTechnicalNote, isOfficialSource, newsAgency, newsImpacts, newsType } from './radarInsights';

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

describe('isOfficialSource', () => {
  it('recognises government portals', () => {
    expect(isOfficialSource('https://www.nfe.fazenda.gov.br/portal/x')).toBe(true);
    expect(isOfficialSource('https://portal.sefaz.ba.gov.br/a')).toBe(true);
    expect(isOfficialSource('https://www12.senado.leg.br/noticias')).toBe(true);
  });

  it('treats press and bad urls as not official', () => {
    expect(isOfficialSource('https://www.contabeis.com.br/noticias/1')).toBe(false);
    expect(isOfficialSource('https://news.google.com/rss/articles/x')).toBe(false);
    expect(isOfficialSource('not a url')).toBe(false);
  });
});

describe('impactLevel', () => {
  it('is confirmed only for an official technical act', () => {
    expect(impactLevel(['Nota Técnica', 'NF-e'], true)).toBe('confirmado');
    expect(impactLevel(['Nota Técnica', 'NF-e'], false)).toBe('possível');
    expect(impactLevel(['Reforma Tributária'], true)).toBe('possível');
    expect(impactLevel([], true)).toBe('informativo');
  });
});

describe('isNewTechnicalNote', () => {
  const now = new Date('2026-12-06T12:00:00Z').getTime();
  it('flags recent Notas Técnicas only', () => {
    expect(isNewTechnicalNote('NT 2026.001', ['Nota Técnica'], '2026-11-20T00:00:00Z', now)).toBe(true);
    expect(isNewTechnicalNote('NT 2026.001', ['Nota Técnica'], '2026-09-01T00:00:00Z', now)).toBe(false);
    expect(isNewTechnicalNote('Notícia', ['NF-e'], '2026-12-01T00:00:00Z', now)).toBe(false);
  });
});
