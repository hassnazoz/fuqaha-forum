export const CATEGORY_MAP: Record<string, string> = {
  'فتاوى': 'fatwa',
  'نوازل': 'nawazil',
  'أبحاث': 'research',
  'قرارات': 'decisions',
  'مقالات': 'articles',
  'تدوينة': 'tadwina',
};

export const REVERSE_CATEGORY_MAP: Record<string, string> = {
  fatwa: 'فتاوى',
  nawazil: 'نوازل',
  research: 'أبحاث',
  decisions: 'قرارات',
  articles: 'مقالات',
  tadwina: 'تدوينة',
};

export function getCategoryUrl(catName: string): string {
  return `/category/${CATEGORY_MAP[catName] || 'research'}`;
}

export function getSafeSlug(rawSlug: string): string {
  if (/^[a-zA-Z0-9_-]+$/.test(rawSlug) && rawSlug.length <= 60) {
    return rawSlug;
  }
  let hash = 2166136261;
  for (let i = 0; i < rawSlug.length; i++) {
    hash ^= rawSlug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const datePrefix = rawSlug.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  const code = (hash >>> 0).toString(36);
  return datePrefix ? `${datePrefix}-${code}` : `p-${code}`;
}

export function getAuthorSlug(authorName: string): string {
  const clean = (authorName || 'هيئة التحرير').trim();
  return getSafeSlug(clean);
}

export function getAuthorUrl(authorName: string): string {
  return `/author/${getAuthorSlug(authorName)}`;
}
