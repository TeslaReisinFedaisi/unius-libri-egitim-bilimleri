export function trLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

const FOLD_MAP: Record<string, string> = {
  ı: 'i',
  İ: 'i',
  I: 'i',
  ş: 's',
  Ş: 's',
  ğ: 'g',
  Ğ: 'g',
  ü: 'u',
  Ü: 'u',
  ö: 'o',
  Ö: 'o',
  ç: 'c',
  Ç: 'c',
  â: 'a',
  Â: 'a',
  î: 'i',
  Î: 'i',
  û: 'u',
  Û: 'u',
};

export function trFold(text: string): string {
  return trLower(text).replace(/[ıİIşŞğĞüÜöÖçÇâÂîÎûÛ]/g, (ch) => FOLD_MAP[ch] ?? ch);
}

export function trCompare(a: string, b: string): number {
  return a.localeCompare(b, 'tr-TR');
}

export function formatNumber(n: number): string {
  return n.toLocaleString('tr-TR');
}
