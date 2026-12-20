// Where a command works, as the person reached it. Node knows only the physical folder: after `cd repo/packages/ui`,
// where packages/ui is a link a cloned repo brought along to ~/.claude, process.cwd() is ~/.claude, and nothing in it
// shows the way taken. The shell's $PWD and --cwd as typed still show that way, so the CLI walks it, and refuses a
// link that came with a project before anything is read or written.

import { realpathSync } from 'node:fs';
import { lstat, realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, parse, relative, resolve, sep } from 'node:path';
import { inside, LinkError } from './fs-safe.ts';
import { quoted } from './schema.ts';
import { CliError } from './ui.ts';

/** Whether two paths are one folder, by where they really are. */
function sameFolder(a: string, b: string): boolean {
  try {
    return realpathSync.native(a) === realpathSync.native(b);
  } catch {
    return false;
  }
}

/**
 * The folder a command works in, written the way the person reached it: `--cwd` resolved against the logical working
 * folder, else `$PWD` when it is absolute and really is the folder the process runs in. Undefined when there is no
 * such path to go by, as when another program starts the CLI without a $PWD of its own.
 */
export function logicalFolder(
  cwdFlag: string | undefined,
  pwd: string | undefined = process.env.PWD,
  physical: string = process.cwd(),
): string | undefined {
  // A $PWD from somewhere else, as a parent process may pass on, says nothing about this run.
  const here = pwd !== undefined && isAbsolute(pwd) && sameFolder(pwd, physical) ? resolve(pwd) : undefined;
  if (cwdFlag !== undefined) return resolve(here ?? physical, cwdFlag);
  return here;
}

// What makes a folder a project, or part of one.
const PROJECT_MARKS = ['.git', '.hg', '.svn', 'package.json', 'pnpm-workspace.yaml', 'crumza.json'];

// What makes the home folder itself a project, for the link check. Not a package.json alone: npm leaves one behind
// when someone runs it in their home folder once, and a link below such a home (~/dev on another disk) is theirs.
const HOME_PROJECT_MARKS = ['.git', 'crumza.json'];

// What lets init set up the home folder itself: a CI image or a container whose home is the work folder.
const HOME_INIT_MARKS = ['.git', 'package.json', 'crumza.json'];

/** Whether anything, even a link, is at `path`. */
const exists = (path: string): Promise<boolean> =>
  lstat(path).then(
    () => true,
    () => false,
  );

/** Whether `folder` holds one of `marks`. */
async function holds(folder: string, marks: readonly string[]): Promise<boolean> {
  for (const mark of marks) if (await exists(join(folder, mark))) return true;
  return false;
}

/** The home folder as the system gives it, and where it really is, since a path may use either. */
const homeFolders = async (): Promise<string[]> => [homedir(), await realpath(homedir()).catch(() => homedir())];

/**
 * Whether a folder is a project a link can come with. Never the file system root or a folder above home; home itself
 * only with .git or crumza.json; any other folder with any mark.
 */
async function isProject(folder: string, root: string, homes: readonly string[]): Promise<boolean> {
  if (folder === root || homes.some((home) => inside(folder, home))) return false;
  return holds(folder, homes.includes(folder) ? HOME_PROJECT_MARKS : PROJECT_MARKS);
}

/** The nearest of these folders, from the last, that is a project. */
async function nearestProject(
  folders: readonly string[],
  root: string,
  homes: readonly string[],
): Promise<string | undefined> {
  for (const folder of [...folders].reverse()) if (await isProject(folder, root, homes)) return folder;
  return undefined;
}

/** The project the real folder `target` is, or sits in, walking up where it really is; undefined when there is none. */
async function projectAround(target: string, homes: readonly string[]): Promise<string | undefined> {
  const { root } = parse(target);
  for (let at = target; ; at = dirname(at)) {
    if (await isProject(at, root, homes)) return at;
    if (dirname(at) === at) return undefined;
  }
}

const within = (folder: string, path: string): boolean => path === folder || inside(folder, path);

// A path printed in a message: as it is, unless it holds a control character, a line break or a direction mark.
const UNPRINTABLE_PATH =
  // biome-ignore lint/suspicious/noControlCharactersInRegex: matching control characters is the point.
  /[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/;
const printable = (path: string): string => (UNPRINTABLE_PATH.test(path) ? quoted(path) : path);

/**
 * Refuses `folder` when a link on the way to it was carried in by a project, or leads a write into another project:
 * - a link below a folder that looks like a project, leading outside it: it came with that project, and could lead
 *   anywhere, ~/.claude and ~/.ssh included. One that stays inside the project, as monorepos link their packages, is
 *   fine.
 * - with `writes`, a link leading into another project, wherever the link sits: the top folder of an archive linked
 *   to ../code/app would have Crumza write into that app.
 * - with `init`, any link below the home folder other than home's own children, wherever it leads.
 * A link with nothing like a project around it is the person's own (/tmp on macOS, ~/dev on another disk, a cloud
 * folder) and is followed; the root, home without .git or crumza.json, and the folders above home never count.
 * Where a refusal has a real folder to offer, its hint names it.
 */
export async function refuseCarriedLinks(folder: string, run: { writes: boolean; init: boolean }): Promise<void> {
  const { root } = parse(folder);
  const passed = [root];
  const homes = await homeFolders();
  for (const part of folder.slice(root.length).split(sep).filter(Boolean)) {
    const at = join(passed.at(-1) ?? root, part);
    const stats = await lstat(at).catch(() => undefined);
    // Nothing there yet: nothing further on the way to follow.
    if (!stats) return;
    if (stats.isSymbolicLink()) {
      const real = await realpath(at).catch(() => undefined);
      const project = await nearestProject(passed, root, homes);
      if (project !== undefined) {
        const realProject = await realpath(project).catch(() => project);
        if (real === undefined || !within(realProject, real)) {
          throw new LinkError(
            `${printable(at)} is a link inside the project at ${printable(project)}, and leads to ${printable(real ?? 'nowhere')}. Crumza works only in a project's own folders.`,
            'If you did not make that link yourself, remove it.',
            'link',
          );
        }
      } else if (real !== undefined) {
        // The real folder to run from instead: where the whole way leads, not only this link.
        const hint = `Run Crumza from the real folder: cd ${quoted(await realpath(folder).catch(() => real))}`;
        const other = run.writes ? await projectAround(real, homes) : undefined;
        if (other !== undefined) {
          throw new LinkError(
            `${printable(at)} is a link to ${printable(real)}, in the project at ${printable(other)}. Crumza writes only into the project it runs in.`,
            hint,
            'link',
          );
        }
        // init sets up a whole project, so a link deeper than home's own children (Downloads/x/notes leading to
        // ~/Documents/notes) is refused whatever it leads to. Home's own links (~/dev on another disk) are the person's.
        if (run.init && homes.some((home) => inside(home, at) && dirname(at) !== home)) {
          throw new LinkError(
            `${printable(at)} is a link below your home folder, to ${printable(real)}. init sets up a project only in a folder reached without one.`,
            hint,
            'link',
          );
        }
      }
    }
    passed.push(at);
  }
}

/**
 * Refuses, as a place to set up a project, the home folder unless it is a project itself, and any folder inside a
 * hidden folder that sits directly in home: those hold the person's own settings (~/.claude, ~/.ssh, ~/.config/fish),
 * and a run with no logical path to check could be led there.
 */
export async function refuseHomeFolders(folder: string): Promise<void> {
  const home = (await homeFolders())[1] ?? homedir();
  const real = await realpath(folder).catch(() => folder);
  const hint = 'Run init in the folder of your app.';
  if (real === home) {
    if (await holds(home, HOME_INIT_MARKS)) return;
    throw new CliError(
      `${printable(real)} is your home folder. Crumza sets up a project in a folder of its own, never there.`,
      {
        code: 'usage',
        hint,
      },
    );
  }
  if (inside(home, real) && relative(home, real).split(sep)[0]?.startsWith('.')) {
    throw new CliError(
      `${printable(real)} is in a hidden folder in your home folder, where tools keep their settings. Crumza never sets up a project there.`,
      { code: 'usage', hint },
    );
  }
}
