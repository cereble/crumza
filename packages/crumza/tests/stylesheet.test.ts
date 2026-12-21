import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { TAILWIND_ORDER, wireCss } from '../src/project.ts';

// init adds one line to a stylesheet someone else wrote, so what matters is where it lands: a line in the middle of a
// statement breaks the whole file, and one inside a comment does nothing while init says it is done.
const LINE = '@import "../crumza/crumza.css";';
const wire = (css: string, tailwind?: number): string | undefined => wireCss(css, '../crumza/crumza.css', tailwind);

describe('the import init adds to the app stylesheet', () => {
  test('goes after an @import that takes several lines, never inside it', () => {
    assert.equal(
      wire('@import "tailwindcss"\n  source("../src");\n\nbody { margin: 0 }\n', 4),
      `${TAILWIND_ORDER}\n@import "tailwindcss"\n  source("../src");\n${LINE}\n\nbody { margin: 0 }\n`,
    );
    const fonts = '@import url(https://fonts.example/css2?family=Inter:wght@400;500&display=swap);\nbody {}\n';
    assert.equal(wire(fonts), fonts.replace('\nbody', `\n${LINE}\nbody`));
  });

  test('never lands in a comment, and one that is commented out does not count as there', () => {
    assert.equal(
      wire('@import "./a.css"; /* base */\n/*\n@import "./old.css";\n*/\nbody {}\n'),
      `@import "./a.css"; /* base */\n${LINE}\n/*\n@import "./old.css";\n*/\nbody {}\n`,
    );
    const off = `/*\n${LINE}\n*/\nbody {}\n`;
    assert.equal(wire(off), `${LINE}\n${off}`);
    assert.equal(wire('/* @import "tailwindcss"; */\n')?.includes(TAILWIND_ORDER), false);
  });

  test('is added once, and keeps the line endings and the byte order mark the file has', () => {
    const windows = '\ufeff@charset "utf-8";\r\n@import "tailwindcss";\r\nbody {}\r\n';
    const wired = wire(windows, 4);
    assert.equal(
      wired,
      `\ufeff@charset "utf-8";\r\n${TAILWIND_ORDER}\r\n@import "tailwindcss";\r\n${LINE}\r\nbody {}\r\n`,
    );
    assert.equal(wire(wired ?? '', 4), undefined);
    assert.equal(wire(''), `${LINE}\n`);
    assert.equal(wire('body {}'), `${LINE}\nbody {}`);
  });
});
