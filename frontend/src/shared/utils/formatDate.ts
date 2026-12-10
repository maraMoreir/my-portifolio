/**
 * Formats an ISO date or datetime as a long pt-BR date ("15 de fevereiro de 2024").
 * Only the calendar part is read, as a local date, so a UTC midnight never shows as the previous day.
 */
export const formatDate = (dateString: string): string => {
  const [year, month, day] = dateString.split('T')[0].split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
