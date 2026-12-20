// The React hooks rules a Next.js app turns on (eslint-config-next 16 uses the plugin's recommended set), run over the
// kit's React code, so a project that lints the copied files sees no error from Crumza. Biome does everything else.
import { readFileSync } from 'node:fs';
import babelParser from '@babel/eslint-parser';
import reactHooks from 'eslint-plugin-react-hooks';

// Components that still fail, by item name: Phase B packages take theirs off the list as they fix them.
const pending = JSON.parse(readFileSync(new URL('./tests/pending.json', import.meta.url), 'utf8'));
const skipped = pending.hooks.map((name) => `src/components/${name}.tsx`);

export default [
  { ignores: skipped },
  {
    files: ['src/**/*.tsx', 'src/lib/react.ts'],
    languageOptions: {
      // TypeScript 7 has no compiler API for typescript-eslint, so Babel reads the TypeScript. The compiler-backed
      // rules parse the source again on their own.
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { babelrc: false, configFile: false, parserOpts: { plugins: ['jsx', 'typescript'] } },
      },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
];
