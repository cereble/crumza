import assert from 'node:assert/strict';
import { test } from 'node:test';
import { headersFor, parseHeaders, resolveAsset } from '../scripts/platform.ts';

// The local server answers as Cloudflare's static assets do (html_handling auto-trailing-slash, 404-page and
// _headers), so the browser tests see what production serves.
const files = new Set([
  'index.html',
  '404.html',
  'docs/index.html',
  'showcase/desktop/index.html',
  'showcase/desktop/editor.html',
  'site.webmanifest',
]);
const isFile = (path: string): boolean => files.has(path);
const at = (pathname: string) => resolveAsset(pathname, isFile);

test('pages answer at their clean addresses', () => {
  assert.deepEqual(at('/'), { file: 'index.html', status: 200 });
  assert.deepEqual(at('/docs/'), { file: 'docs/index.html', status: 200 });
  assert.deepEqual(at('/showcase/desktop/editor'), { file: 'showcase/desktop/editor.html', status: 200 });
  assert.deepEqual(at('/site.webmanifest'), { file: 'site.webmanifest', status: 200 });
});

test('every other spelling of a page redirects to its clean address', () => {
  assert.deepEqual(at('/docs'), { redirect: '/docs/' });
  assert.deepEqual(at('/docs/index.html'), { redirect: '/docs/' });
  assert.deepEqual(at('/docs/index'), { redirect: '/docs/' });
  assert.deepEqual(at('/showcase/desktop/editor.html'), { redirect: '/showcase/desktop/editor' });
  assert.deepEqual(at('/showcase/desktop/editor/'), { redirect: '/showcase/desktop/editor' });
  assert.deepEqual(at('/404.html'), { redirect: '/404' });
});

test('an address that leads nowhere answers 404 with the not-found page', () => {
  assert.deepEqual(at('/nope'), { file: '404.html', status: 404 });
  assert.deepEqual(at('/docs/nope/'), { file: '404.html', status: 404 });
  assert.deepEqual(at('/nope.html'), { file: '404.html', status: 404 });
  assert.deepEqual(at('/../etc/passwd'), { file: '404.html', status: 404 });
});

test('headers apply by pattern, in byte order, joined unless a rule detaches them', () => {
  const rules = parseHeaders(`# a comment
/assets/*
  ! Cache-Control
  Cache-Control: immutable
/*
  X-Content-Type-Options: nosniff
  Link: <a>
/docs/:page/
  Link: <b>
`);
  const page = headersFor(rules, '/docs/button/');
  assert.equal(page.get('cache-control'), 'public, max-age=0, must-revalidate');
  assert.equal(page.get('x-content-type-options'), 'nosniff');
  assert.equal(page.get('link'), '<a>, <b>');
  const bundle = headersFor(rules, '/assets/site-ABCD1234.js');
  assert.equal(bundle.get('cache-control'), 'immutable');
  assert.equal(bundle.get('link'), '<a>');
  assert.equal(headersFor(rules, '/docs/a/b/').get('link'), '<a>');
});
