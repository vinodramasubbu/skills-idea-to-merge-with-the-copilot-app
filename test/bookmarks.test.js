import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatBookmark,
  loadBookmarks,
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
