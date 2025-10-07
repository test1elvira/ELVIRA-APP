export const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

type SortDirection = 'asc' | 'desc';

export const compareStrings = (a: string, b: string, direction: SortDirection): number => {
  return direction === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
};

export const compareNumbers = (a: number, b: number, direction: SortDirection): number => {
  return direction === 'asc' ? a - b : b - a;
};

export const compareDates = (a: Date, b: Date, direction: SortDirection): number => {
  return direction === 'asc'
    ? a.getTime() - b.getTime()
    : b.getTime() - a.getTime();
};

export const compareValues = (aValue: any, bValue: any, direction: SortDirection): number => {
  if (aValue === null || aValue === undefined) return 1;
  if (bValue === null || bValue === undefined) return -1;

  if (typeof aValue === 'string' && typeof bValue === 'string') {
    return compareStrings(aValue, bValue, direction);
  }

  if (typeof aValue === 'number' && typeof bValue === 'number') {
    return compareNumbers(aValue, bValue, direction);
  }

  if (aValue instanceof Date && bValue instanceof Date) {
    return compareDates(aValue, bValue, direction);
  }

  const aString = String(aValue);
  const bString = String(bValue);
  return compareStrings(aString, bString, direction);
};
