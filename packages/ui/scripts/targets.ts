import { readFileSync } from 'node:fs';

/** A browser Crumza names a floor for. */
export type Browser = 'chrome' | 'edge' | 'safari' | 'firefox';

/**
 * The oldest version of each browser Crumza supports, from `browsers.json`: the one place the floor is set. The builds
 * target it, the docs state it, and the floor tests run on exactly these versions.
 */
export const FLOOR: Readonly<Record<Browser, number>> = JSON.parse(
  readFileSync(new URL('../browsers.json', import.meta.url), 'utf8'),
) as Record<Browser, number>;

/** The floor as esbuild targets: `chrome125`, `edge125`, `safari18`, `firefox128`. */
export const esbuildTargets = (): string[] => Object.entries(FLOOR).map(([browser, version]) => `${browser}${version}`);

/** The floor as a sentence for the docs: "Chrome and Edge 125, Safari 18 and Firefox 128". */
export function floorWords(): string {
  const chromium =
    FLOOR.chrome === FLOOR.edge ? `Chrome and Edge ${FLOOR.chrome}` : `Chrome ${FLOOR.chrome}, Edge ${FLOOR.edge}`;
  return `${chromium}, Safari ${FLOOR.safari} and Firefox ${FLOOR.firefox}`;
}
