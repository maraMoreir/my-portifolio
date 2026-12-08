import { pageList } from '../../shared/utils/pageList';

export { pageList };

export const PAGE_SIZE = 9;

export interface TopicFilter {
  label: string;
  /** Sent to the API; several topics are comma-separated (an item matches any of them). */
  value: string;
  /** Narrower options shown once this filter is active (e.g. BP-e TM / BP-e TA). */
  refinements?: TopicFilter[];
}

export interface TopicGroup {
  title: string;
  filters: TopicFilter[];
}

/** Topic filters grouped by category (values match the topics the API stores). */
export const TOPIC_GROUPS: TopicGroup[] = [
  {
    title: 'Tributos',
    filters: [
      { label: 'Reforma Tributária', value: 'Reforma Tributária' },
      { label: 'IBS', value: 'IBS' },
      { label: 'CBS', value: 'CBS' },
      { label: 'Imposto Seletivo (IS)', value: 'Imposto Seletivo' },
      { label: 'ISS', value: 'ISS' },
    ],
  },
  {
    title: 'Documentos fiscais',
    filters: [
      { label: 'NF-e', value: 'NF-e' },
      { label: 'NFC-e', value: 'NFC-e' },
      { label: 'NFS-e', value: 'NFS-e' },
      { label: 'CT-e', value: 'CT-e' },
      { label: 'MDF-e', value: 'MDF-e' },
      { label: 'GNRE', value: 'GNRE' },
      {
        label: 'BP-e',
        value: 'BP-e,BP-e TM,BP-e TA',
        refinements: [
          { label: 'BP-e TM', value: 'BP-e TM' },
          { label: 'BP-e TA', value: 'BP-e TA' },
        ],
      },
      { label: 'NFCom', value: 'NFCom' },
      { label: 'NF3e', value: 'NF3e' },
      { label: 'DC-e', value: 'DC-e' },
    ],
  },
  {
    title: 'Publicações técnicas',
    filters: [
      { label: 'Notas Técnicas', value: 'Nota Técnica' },
      { label: 'Legislação', value: 'Legislação' },
      { label: 'Ajustes SINIEF', value: 'Ajuste SINIEF' },
      { label: 'Atos COTEPE', value: 'Ato COTEPE' },
    ],
  },
];


/** "6 de dezembro de 2026, 14:30" in the visitor's timezone. */
export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
