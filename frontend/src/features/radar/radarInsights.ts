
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
  if (topics.some((topic) => LEGISLATION_TOPICS.includes(topic))) return 'Legislação';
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

export const newsAgency = (title: string, source: string): string | null => {
  const text = normalize(`${title} ${source}`);
  return AGENCIES.find(([pattern]) => pattern.test(text))?.[1] ?? null;
};

export const newsImpacts = (topics: string[]): string[] => {
  const hasDocument = topics.some((topic) => DOCUMENT_TOPICS.includes(topic));
  const hasLayout = topics.some((topic) => ['Nota Técnica', 'Ajuste SINIEF', 'Ato COTEPE'].includes(topic));
  const hasTax = topics.some((topic) => TAX_TOPICS.includes(topic));
  const hasRule = hasLayout || topics.includes('Legislação');

  const impacts: string[] = [];
  if (hasDocument) impacts.push('Emissão e recepção de documentos fiscais');
  if (hasLayout) impacts.push('Layouts XML e validações');
  if (hasTax) impacts.push('Regras de tributação');
  if ((hasDocument || hasLayout) && hasTax) impacts.push('Integrações com ERPs');
  if (hasRule) impacts.push('Adequações em sistemas fiscais');
  return impacts;
};

const OFFICIAL_HOST = /(\.gov\.br|\.leg\.br|\.jus\.br)$|(^|\.)(sefaz|fazenda|receita|confaz|encat)\b/;

export const isOfficialSource = (url: string): boolean => {
  try {
    return OFFICIAL_HOST.test(new URL(url).hostname.toLowerCase());
  } catch {
    return false;
  }
};

export type ImpactLevel = 'confirmado' | 'possível' | 'informativo';

const LAYOUT_TOPICS = ['Nota Técnica', 'Ajuste SINIEF', 'Ato COTEPE'];

export const impactLevel = (topics: string[], official: boolean): ImpactLevel => {
  if (official && topics.some((topic) => LAYOUT_TOPICS.includes(topic))) return 'confirmado';
  return newsImpacts(topics).length > 0 ? 'possível' : 'informativo';
};

const NEW_DAYS = 30;

export const isNewTechnicalNote = (title: string, topics: string[], publishedAt: string, now = Date.now()): boolean =>
  newsType(title, topics) === 'Nota Técnica' &&
  now - new Date(publishedAt).getTime() <= NEW_DAYS * 24 * 60 * 60 * 1000;
