export const PAGE_SIZE = 9;

/** Topic filters offered as chips (labels match what the API stores). */
export const RADAR_TOPICS = [
  'Reforma Tributária', 'IBS', 'CBS', 'ISS', 'Imposto Seletivo',
  'NF-e', 'NFC-e', 'NFS-e', 'CT-e', 'MDF-e', 'GNRE', 'BP-e', 'BP-e TM', 'BP-e TA',
  'NFCom', 'NF3e', 'DC-e', 'Nota Técnica', 'Documentos fiscais',
];

/** Page numbers to show: always first/last, the current one and its neighbours; null = "…". */
export const pageList = (current: number, total: number): (number | null)[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  const result: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push(null);
    result.push(p);
  });
  return result;
};
