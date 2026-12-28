export const STORAGE_KEY = 'mona-bookmarks';
export const COUNTER_KEY = 'mona-bookmarks-counter';

export function normalizeUrl(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return null;

  const withProtocol = /^[a-z][a-z\d+\-.]*:/i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname) {
      return null;
    }
    if (parsed.pathname === '/' && !parsed.search && !parsed.hash) {
      return parsed.origin;
    }
    return parsed.href.replace(/\/$/, '');
  } catch {
    return null;
  }
}

export function loadBookmarks(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return [];

  try {
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) return [];

    return value.filter((bookmark) => {
      if (!bookmark || typeof bookmark !== 'object' || Array.isArray(bookmark)) {
        return false;
      }
      return typeof bookmark.url === 'string'
        && bookmark.url.trim().length > 0
        && typeof bookmark.slug === 'string'
        && /^mona-[a-z\d]+$/i.test(bookmark.slug);
    }).map(({ url, slug }) => ({ url, slug }));
  } catch {
    return [];
  }
}

export function formatBookmark(bookmark) {
  if (!bookmark || typeof bookmark.url !== 'string' || typeof bookmark.slug !== 'string') {
    return '';
  }
  return `${bookmark.url} :: ${bookmark.slug}`;
}

export function encodeBase62(number) {
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let value = Math.max(0, Math.floor(Number(number) || 0));
  if (value === 0) return '0';

  let encoded = '';
  while (value > 0) {
    encoded = alphabet[value % 62] + encoded;
    value = Math.floor(value / 62);
  }
  return encoded;
}

export function nextSlug(counter) {
  const parsed = Number.parseInt(String(counter), 10);
  const safeCounter = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  return `mona-${encodeBase62(safeCounter + 1)}`;
}

export function nextAvailableSlug(counter, bookmarks) {
  const parsed = typeof counter === 'string' && /^\d+$/.test(counter)
    ? Number(counter)
    : NaN;
  let current = Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : 0;
  const used = new Set(bookmarks.map((bookmark) => bookmark.slug));
  let slug;

  do {
    if (current >= Number.MAX_SAFE_INTEGER) current = 0;
    slug = nextSlug(current);
    current += 1;
  } while (used.has(slug));

  return { slug, counter: current };
}
