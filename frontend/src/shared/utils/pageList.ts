export const pageList = (current: number, total: number): (number | null)[] => {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((pageNumber) => pageNumber >= 1 && pageNumber <= total));
  const sorted = [...pages].sort((first, second) => first - second);
  const result: (number | null)[] = [];
  sorted.forEach((pageNumber, index) => {
    if (index > 0 && pageNumber - sorted[index - 1] > 1) result.push(null);
    result.push(pageNumber);
  });
  return result;
};
