import { createInterface } from 'node:readline/promises';

/** An error the person can act on: printed as a plain sentence, without a stack. */
export class CliError extends Error {
  override name = 'CliError';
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

export interface Output {
  log(line?: string): void;
  warn(line: string): void;
}

export const console_: Output = {
  log: (line = '') => process.stdout.write(`${line}\n`),
  warn: (line) => process.stderr.write(`${yellow(line)}\n`),
};

/** Asks a yes or no question on a terminal; anywhere else it answers with the default and does not wait. */
export async function confirm(question: string, fallback: boolean): Promise<boolean> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return fallback;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = (await rl.question(`${question} ${dim(fallback ? '(Y/n)' : '(y/N)')} `)).trim().toLowerCase();
    return answer === '' ? fallback : answer === 'y' || answer === 'yes';
  } finally {
    rl.close();
  }
}
