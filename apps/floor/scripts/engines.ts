import type { Browser } from 'chromium-floor';
import { chromium } from 'chromium-floor';
import { firefox, webkit } from 'gecko-webkit-floor';
import { FLOOR } from '../../../packages/ui/scripts/targets.ts';

/** An engine the floor tests run, driven by the old Playwright that ships exactly the floor's build of it. */
export type Engine = 'chromium' | 'firefox' | 'webkit';

/**
 * The major version each engine's build must report: the floor in `browsers.json`. Chrome and Edge share Chromium,
 * so its build stands for both.
 */
export const VERSIONS: Readonly<Record<Engine, readonly number[]>> = {
  chromium: [FLOOR.chrome, FLOOR.edge],
  firefox: [FLOOR.firefox],
  webkit: [FLOOR.safari],
};

/** Launches the floor build of `engine` through the library that ships it. */
export async function launch(engine: Engine): Promise<Browser> {
  if (engine === 'chromium') return chromium.launch({ args: ['--mute-audio'] });
  // The newer library's types add to the older one's, its clock for one, so the two do not match; every call the
  // tests make is the same in both.
  return (await (engine === 'firefox' ? firefox : webkit).launch()) as unknown as Browser;
}
