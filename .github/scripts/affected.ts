import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';

/*
 * Which checks a pull request needs. Lint, types and the unit tests always run, so this names only the slow ones: the
 * CLI on other systems, and the browser suites. A file no rule knows needs them all, so a new folder is checked too much
 * rather than too little. On main everything runs, whatever changed.
 */

export const CHECKS = ['cli', 'docs', 'react', 'floor', 'site'] as const;
export type Check = (typeof CHECKS)[number];

/** The first rule that knows a file decides. The kit, the CLI and the workspace have none: every suite rests on them. */
const RULES: readonly (readonly [files: RegExp, checks: readonly Check[]])[] = [
  // The desktop apps of the showcase are also what the docs suites test the kit's window parts on.
  [/^apps\/site\/(src\/(apps\/|blocks\/|prints\.ts$)|scripts\/playground-art\.ts$)/, ['docs', 'floor', 'site']],
  // The CLI carries the component docs, for `crumza view` and the MCP server.
  [/^apps\/site\/src\/(docs\/|site\.ts$|pages\/spring-lab\.ts$)/, ['cli', 'site']],
  [/^apps\/site\//, ['site']],
  [/^apps\/docs\//, ['docs', 'floor']],
  [/^apps\/react\//, ['react']],
  [/^apps\/floor\//, ['floor']],
  // Words for people, which nothing is built from.
  [/^[^/]+\.md$|^LICENSE$|^\.github\/(ISSUE_TEMPLATE\/|pull_request_template\.md$)/, []],
];

/** The checks that a set of changed files needs, in the order of CHECKS. */
export function affected(files: readonly string[]): Check[] {
  const needed = new Set(files.flatMap((file) => RULES.find(([known]) => known.test(file))?.[1] ?? CHECKS));
  return CHECKS.filter((check) => needed.has(check));
}

/** What a pull request changes: GitHub checks out its merge with the base, whose first parent is the base. */
function changedFiles(): string[] | null {
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request') return null;
  const git = (...given: string[]): string => execFileSync('git', given, { encoding: 'utf8' });
  try {
    git('rev-parse', '--verify', '--quiet', 'HEAD^2');
    // Both names of a renamed file count.
    return git('diff', '--name-only', '--no-renames', '-z', 'HEAD^1', 'HEAD').split('\0').filter(Boolean);
  } catch {
    // Not a merge, as in a run on a laptop: nothing to compare with, so everything runs.
    return null;
  }
}

if (import.meta.main) {
  const files = changedFiles();
  const checks = files ? affected(files) : CHECKS;
  console.log(
    files ? `${files.length} changed files need: ${checks.join(', ') || 'no slow check'}` : 'Everything runs.',
  );
  // The browser suites run in Playwright's own image, of the version the workspace has.
  const { devDependencies } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')) as {
    devDependencies: Record<string, string>;
  };
  const outputs = [`checks=${JSON.stringify(checks)}`, `playwright=${devDependencies['@playwright/test']}`];
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${outputs.join('\n')}\n`);
}
