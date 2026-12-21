import { createInterface } from 'node:readline/promises';
import { stripVTControlCharacters } from 'node:util';

/**
 * What went wrong, for scripts and agents. Each code has its own exit code, so a script can tell a typo from a
 * registry that is down without reading the message.
 */
export type ErrorCode =
  | 'usage'
  | 'not-found'
  | 'network'
  | 'kept'
  | 'no-project'
  | 'invalid-config'
  | 'exists'
  | 'needed'
  | 'link'
  | 'error';

/** 2 for a wrong command line, 3 for no such item, 4 for a registry out of reach, 5 for files kept; 1 for the rest. */
export const EXIT_CODES: Readonly<Record<ErrorCode, number>> = {
  usage: 2,
  'not-found': 3,
  network: 4,
  kept: 5,
  'no-project': 1,
  'invalid-config': 1,
  exists: 1,
  needed: 1,
  link: 1,
  error: 1,
};

export interface ErrorDetails extends ErrorOptions {
  readonly code?: ErrorCode | undefined;
  /** The next step, in a sentence. */
  readonly hint?: string | undefined;
}

/** An error the person can act on: printed as a plain sentence, without a stack. */
export class CliError extends Error {
  override name = 'CliError';
  readonly code: ErrorCode;
  readonly hint: string | undefined;

  constructor(message: string, details: ErrorDetails = {}) {
    super(message, details.cause === undefined ? undefined : { cause: details.cause });
    this.code = details.code ?? 'error';
    this.hint = details.hint;
  }
}

const colour = process.stdout.isTTY === true && process.env.NO_COLOR === undefined && process.env.TERM !== 'dumb';
const paint =
  (open: number, close: number) =>
  (text: string): string =>
    colour ? `\u001b[${open}m${text}\u001b[${close}m` : text;

export const dim: (text: string) => string = paint(2, 22);
export const accent: (text: string) => string = paint(36, 39);
export const green: (text: string) => string = paint(32, 39);
export const yellow: (text: string) => string = paint(33, 39);
export const red: (text: string) => string = paint(31, 39);

// The colours above, and nothing else, may reach the terminal.
// biome-ignore lint/suspicious/noControlCharactersInRegex: these are the escapes Crumza itself writes.
const OURS = /\u001b\[(?:2|22|31|32|33|36|39)m/g;
// C0 controls but tab and newline, DEL, C1 controls (8-bit escapes some terminals obey), and the bidirectional
// overrides that can make a path read as another.
// biome-ignore lint/suspicious/noControlCharactersInRegex: matching control characters is the point.
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g;

const strip = (text: string): string => stripVTControlCharacters(text).replace(CONTROL, '');

/**
 * The text without terminal control characters: a registry's titles, docs and paths could otherwise clear the screen,
 * set the clipboard or retitle the window. Crumza's own colours stay when `keepColours` is on.
 */
export function clean(text: string, keepColours: boolean = colour): string {
  if (!keepColours) return strip(text);
  let out = '';
  let last = 0;
  for (const match of text.matchAll(OURS)) {
    out += strip(text.slice(last, match.index)) + match[0];
    last = match.index + match[0].length;
  }
  return out + strip(text.slice(last));
}

export interface Output {
  log(line?: string): void;
  warn(line: string): void;
}

/** Every line cleaned on its way out. */
export const cleaned = (io: Output): Output => ({
  log: (line = '') => io.log(clean(line)),
  warn: (line) => io.warn(clean(line)),
});

/** Prints nothing: the human lines of a command run with --json. */
export const SILENT: Output = { log: () => {}, warn: () => {} };

// Streams whose reader has gone, such as stdout under `crumza list | head -1`. Writing to them again only fails again.
const gone = new WeakSet<NodeJS.WritableStream>();

const write = (stream: NodeJS.WritableStream, text: string): void => {
  if (!gone.has(stream)) stream.write(text);
};

export const console_: Output = {
  log: (line = '') => write(process.stdout, `${line}\n`),
  warn: (line) => write(process.stderr, `${yellow(line)}\n`),
};

/**
 * When the reader of stdout or stderr goes away, stop writing to it and let the command finish: an `add` piped into
 * `head` still writes all its files, and nothing prints a stack.
 */
export function quietWhenClosed(streams: readonly NodeJS.WritableStream[] = [process.stdout, process.stderr]): void {
  for (const stream of streams) {
    stream.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EPIPE' || error.code === 'ERR_STREAM_DESTROYED') {
        gone.add(stream);
        return;
      }
      throw error;
    });
  }
}

/** Asks a yes or no question on a terminal; anywhere else it answers with the default and does not wait. */
export async function confirm(question: string, fallback: boolean): Promise<boolean> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return fallback;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = (await rl.question(`${clean(question)} ${dim(fallback ? '(Y/n)' : '(y/N)')} `)).trim().toLowerCase();
    return answer === '' ? fallback : answer === 'y' || answer === 'yes';
  } finally {
    rl.close();
  }
}
