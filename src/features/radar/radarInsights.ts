/**
 * Extra context for each Radar item, derived from its headline and topics
 * (no article text is stored). These are estimates by topic, so the UI
 * labels them as "possível" impact.
 */

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export type NewsType = 'Nota Técnica' | 'Legislação' | 'Comunicado' | 'Notícia';

const LEGISLATION_TOPICS = ['Legislação', 'Ajuste SINIEF', 'Ato COTEPE'];
const TAX_TOPICS = ['IBS', 'CBS', 'Imposto Seletivo', 'ISS', 'Reforma Tributária'];
const DOCUMENT_TOPICS = [
  'NF-e', 'NFC-e', 'NFS-e', 'CT-e', 'MDF-e', 'GNRE', 'BP-e', 'BP-e TM', 'BP-e TA',
  'NFCom', 'NF3e', 'DC-e', 'Documentos fiscais',
];

export const newsType = (title: string, topics: string[]): NewsType => {
  if (topics.includes('Nota Técnica')) return 'Nota Técnica';
  if (topics.some((t) => LEGISLATION_TOPICS.includes(t))) return 'Legislação';
  if (/\b(comunica|avis[ao]|informa|orienta|alerta)\w*/.test(normalize(title))) return 'Comunicado';
  return 'Notícia';
};

const AGENCIES: [RegExp, string][] = [
  [/\b(receita federal|rfb)\b/, 'Receita Federal'],
  [/\bencat\b/, 'ENCAT'],
  [/\bconfaz\b/, 'CONFAZ'],
  [/\bcotepe\b/, 'COTEPE/ICMS'],
  [/\b(comite gestor|cg-?ibs)\b/, 'Comitê Gestor do IBS'],
  [/\b(sefaz|secretaria (estadual )?da fazenda)\b/, 'SEFAZ'],
  [/\b(ministerio da fazenda|fazenda nacional|pgfn)\b/, 'Ministério da Fazenda'],
  [/\b(senado|camara dos deputados|congresso)\b/, 'Congresso Nacional'],
  [/\bserpro\b/, 'Serpro'],
];

/** The public body the headline (or source) names, if any. */
export const newsAgency = (title: string, source: string): string | null => {
  const text = normalize(`${title} ${source}`);
  return AGENCIES.find(([pattern]) => pattern.test(text))?.[1] ?? null;
};

/** Areas a developer or tax team may need to review, estimated from the topics. */
export const newsImpacts = (topics: string[]): string[] => {
  const hasDocument = topics.some((t) => DOCUMENT_TOPICS.includes(t));
  const hasLayout = topics.some((t) => ['Nota Técnica', 'Ajuste SINIEF', 'Ato COTEPE'].includes(t));
  const hasTax = topics.some((t) => TAX_TOPICS.includes(t));
  const hasRule = hasLayout || topics.includes('Legislação');

  const impacts: string[] = [];
  if (hasDocument) impacts.push('Emissão e recepção de documentos fiscais');
  if (hasLayout) impacts.push('Layouts XML e validações');
  if (hasTax) impacts.push('Regras de tributação');
  if ((hasDocument || hasLayout) && hasTax) impacts.push('Integrações com ERPs');
  if (hasRule) impacts.push('Adequações em sistemas fiscais');
  return impacts;
};

// Government portals: SEFAZ, Receita, Portal NF-e, CONFAZ, Congress, courts.
const OFFICIAL_HOST = /(\.gov\.br|\.leg\.br|\.jus\.br)$|(^|\.)(sefaz|fazenda|receita|confaz|encat)\b/;

/** Official only when the link itself is on a government portal; everything else is press. */
export const isOfficialSource = (url: string): boolean => {
  try {
    return OFFICIAL_HOST.test(new URL(url).hostname.toLowerCase());
  } catch {
    return false;
  }
};

export type ImpactLevel = 'confirmado' | 'possível' | 'informativo';

const LAYOUT_TOPICS = ['Nota Técnica', 'Ajuste SINIEF', 'Ato COTEPE'];

/**
 * "Confirmado" only for a technical act (NT, Ajuste SINIEF, Ato COTEPE)
 * published on an official portal; topic-based guesses stay "possível".
 */
export const impactLevel = (topics: string[], official: boolean): ImpactLevel => {
  if (official && topics.some((t) => LAYOUT_TOPICS.includes(t))) return 'confirmado';
  return newsImpacts(topics).length > 0 ? 'possível' : 'informativo';
};

const NEW_DAYS = 30;

/** A Nota Técnica published in the last 30 days gets highlighted. */
export const isNewTechnicalNote = (title: string, topics: string[], publishedAt: string, now = Date.now()): boolean =>
  newsType(title, topics) === 'Nota Técnica' &&
  now - new Date(publishedAt).getTime() <= NEW_DAYS * 24 * 60 * 60 * 1000;
