import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// The sample apps are written by hand from the kit's parts, so they must keep the markup rules the docs teach. A
// button that opens a menu says so with aria-haspopup, since nothing else tells a screen reader what will open.
const folder = new URL('../src/apps/', import.meta.url);
const sources = readdirSync(folder)
  .filter((file) => file.endsWith('.ts'))
  .map((file) => [file, readFileSync(new URL(file, folder), 'utf8')] as const);

test('every button in a sample app that opens a menu carries aria-haspopup', () => {
  assert.ok(sources.length >= 5);
  const missing: string[] = [];
  let triggers = 0;
  for (const [file, text] of sources) {
    // The ids of the menus this app draws, with any prefix it gives them left out.
    const menus = new Set(
      [...text.matchAll(/class="cz-popover cz-menu"[^>]*\bid="(?:\$\{id\}|DOC)?-?([\w-]+)"/g)].map(
        (match) => match[1] ?? '',
      ),
    );
    for (const [tag, , target = ''] of text.matchAll(
      /<button\b[^>]*\bpopovertarget="(\$\{id\}|DOC)?-?([\w-]+)"[^>]*>/g,
    )) {
      if (!menus.has(target) || /role="menuitem"/.test(tag)) continue;
      triggers += 1;
      if (!/aria-haspopup="menu"/.test(tag)) missing.push(`${file}: ${target}`);
    }
  }
  assert.ok(triggers >= 5, `only ${triggers} menu buttons were found`);
  assert.deepEqual(missing, []);
});
