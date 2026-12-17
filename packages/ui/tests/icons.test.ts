import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// An animated icon is drawn twice: as a React component and as markup for plain HTML. Both must draw the same parts
// in the same order, and move on keyframes its stylesheet has.
const dir = new URL('../src/icons/', import.meta.url);
const read = (file: string): string => readFileSync(new URL(file, dir), 'utf8');
const icons = readdirSync(dir)
  .filter((file) => file.endsWith('.tsx') && file !== 'icon.tsx')
  .map((file) => file.replace(/\.tsx$/, ''));

/** What a drawing is made of: every part, fill role and shape, in order. */
const drawn = (text: string): string[] =>
  [...text.matchAll(/\b(data-part|data-fill|d|cx|cy|r|x|y|width|height|rx|pathLength)="([^"]*)"/g)]
    .filter(([, name, value]) => !(name === 'width' && value === '24') && !(name === 'height' && value === '24'))
    .map(([, name, value]) => `${name}=${value}`);

for (const icon of icons) {
  test(`${icon}: React and HTML draw the same parts, and the stylesheet moves them`, () => {
    const react = read(`${icon}.tsx`)
      .split(/(?=export function )/)
      .slice(1);
    const html = read(`${icon}.ts`)
      .split(/(?=export const )/)
      .slice(1);
    const css = read(`${icon}.css`);
    assert.equal(react.length, html.length);
    for (const [i, component] of react.entries()) {
      const name = /icon="([^"]+)"/.exec(component)?.[1] ?? '';
      const markup = html[i] ?? '';
      assert.ok(markup.includes(`class="cz-ani cz-ani-${name}"`), `${name} has its class in HTML`);
      assert.deepEqual(drawn(component), drawn(markup.replace(/viewBox="[^"]*"/, '')), name);
      for (const [, part] of component.matchAll(/data-part="([^"]+)"/g)) {
        assert.ok(css.includes(`@keyframes cz-ani-${name}-${part} `), `${name} moves ${part}`);
      }
    }
  });
}
