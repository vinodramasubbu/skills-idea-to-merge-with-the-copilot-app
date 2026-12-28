import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatBookmark,
  loadBookmarks,
  nextAvailableSlug,
  normalizeUrl,
} from '../src/lib/bookmarks.js';

test('URL with and without https normalizes to the same value', () => {
  assert.equal(normalizeUrl('example.com'), 'https://example.com');
  assert.equal(normalizeUrl('https://example.com'), 'https://example.com');
});

test('loading empty storage recovers', () => {
  assert.deepEqual(loadBookmarks(''), []);
});

test('loading corrupted storage recovers', () => {
  assert.deepEqual(loadBookmarks('{not json'), []);
});

test('loading legacy storage recovers', () => {
  assert.deepEqual(loadBookmarks('{"url":"https://example.com","slug":"mona-1"}'), []);
});

test('loading non-array storage recovers', () => {
  assert.deepEqual(loadBookmarks('"https://example.com"'), []);
});

test('malformed array entries are dropped', () => {
  const raw = JSON.stringify([
    { url: 'https://example.com', slug: 'mona-1' },
    { url: 42, slug: 'mona-2' },
    null,
  ]);
  assert.deepEqual(loadBookmarks(raw), [
    { url: 'https://example.com', slug: 'mona-1' },
  ]);
});

test('bookmark formatting uses the exact separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});

test('missing counter skips saved slugs without changing bookmarks', () => {
  const bookmarks = [
    { url: 'https://example.com', slug: 'mona-1' },
    { url: 'https://example.org', slug: 'mona-2' },
  ];
  assert.deepEqual(nextAvailableSlug(null, bookmarks), { slug: 'mona-3', counter: 3 });
  assert.deepEqual(bookmarks, [
    { url: 'https://example.com', slug: 'mona-1' },
    { url: 'https://example.org', slug: 'mona-2' },
  ]);
});

test('invalid counters recover and skip used slugs', () => {
  const bookmarks = [{ url: 'https://example.com', slug: 'mona-1' }];
  for (const counter of ['corrupt', '1garbage', '-1', '1.5', 'Infinity', '9007199254740992']) {
    assert.deepEqual(nextAvailableSlug(counter, bookmarks), { slug: 'mona-2', counter: 2 });
  }
});

test('stale counter skips consecutive collisions when a URL is re-added', () => {
  const bookmarks = [
    { url: 'https://example.com', slug: 'mona-2' },
    { url: 'https://example.org', slug: 'mona-3' },
  ];
  assert.deepEqual(nextAvailableSlug('1', bookmarks), { slug: 'mona-4', counter: 4 });
});

test('consecutive additions retain the base62 sequence', () => {
  const bookmarks = [];
  let counter = '59';
  for (const slug of ['mona-Y', 'mona-Z', 'mona-10']) {
    const next = nextAvailableSlug(counter, bookmarks);
    assert.equal(next.slug, slug);
    bookmarks.push({ url: 'https://example.com', slug: next.slug });
    counter = String(next.counter);
  }
});

test('counter wraps safely at the integer precision limit', () => {
  const bookmarks = [{ url: 'https://example.com', slug: 'mona-1' }];
  assert.deepEqual(
    nextAvailableSlug(String(Number.MAX_SAFE_INTEGER), bookmarks),
    { slug: 'mona-2', counter: 2 },
  );
});
