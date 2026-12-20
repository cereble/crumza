import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { brandSheet } from '../src/lib/brand/css.ts';
import { SPRING, springEasing } from '../src/lib/motion/spring.ts';

// The two generated core files. Everything else in src is written by hand and goes to projects as it is. A file URL
// escapes spaces and other characters, so it is turned back into a real path, not read from its pathname.
const path = (relative: string): string => fileURLToPath(new URL(`../${relative}`, import.meta.url));

// The live brand: --cz-brand-* variables in, every colour scale out, computed by the browser.
writeFileSync(path('src/core/brand.css'), brandSheet());

// The CSS spring tokens are baked from the same springs the script uses, so both move alike.
const springs = (['snappy', 'smooth', 'lively', 'pop'] as const).map((name) => {
  const { duration, easing } = springEasing(SPRING[name]);
  return `    --cz-${name}: ${duration}ms ${easing};\n    --cz-${name}-ease: ${easing};`;
});
writeFileSync(
  path('src/core/springs.css'),
  [
    "/* Generated from Crumza's springs (SPRING in lib/motion/spring.ts), so CSS and script move alike. */",
    '@layer crumza.tokens, crumza.base, crumza.components;',
    '',
    '@layer crumza.tokens {',
    '  :root {',
    ...springs,
    '  }',
    '}',
    '',
  ].join('\n'),
);
