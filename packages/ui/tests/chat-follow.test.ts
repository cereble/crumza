import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

// Just enough of a browser for a chat log: frames run when the test asks, and the page's observers report only when
// the test says something changed.
const frames: FrameRequestCallback[] = [];
const changed: (() => void)[] = [];
Object.assign(globalThis, {
  requestAnimationFrame: (callback: FrameRequestCallback) => frames.push(callback),
  cancelAnimationFrame: () => {},
  MutationObserver: class {
    readonly #report: () => void;
    constructor(report: (records: unknown[]) => void) {
      this.#report = () => report([]);
    }
    observe(): void {
      changed.push(this.#report);
    }
    disconnect(): void {
      changed.splice(changed.indexOf(this.#report), 1);
    }
  },
});
const { followLog } = await import('../src/components/chat-follow.ts');

const run = (): void => {
  for (const frame of frames.splice(0)) frame(0);
};

/** One message: it holds the things focus can land on. */
class Message {
  readonly parts: object[] = [{}];
  contains(node: unknown): boolean {
    return node === this || this.parts.includes(node as object);
  }
}

/** A log that scrolls: its content is taller than its box by however much the test says. */
class Log extends EventTarget {
  scrollHeight: number;
  clientHeight = 200;
  scrollTop = 0;
  readonly children: Message[];
  readonly attributes = new Map<string, string>();
  constructor(messages: number, height: number) {
    super();
    this.children = Array.from({ length: messages }, () => new Message());
    this.scrollHeight = height;
  }
  get lastElementChild(): Message | null {
    return this.children.at(-1) ?? null;
  }
  contains(node: unknown): boolean {
    return node === this || this.children.some((child) => child.contains(node));
  }
  closest(): null {
    return null;
  }
  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }
  hasAttribute(name: string): boolean {
    return this.attributes.has(name);
  }
  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
  }
  removeAttribute(name: string): void {
    this.attributes.delete(name);
  }
  scrollTo({ top }: { top: number }): void {
    this.scrollTop = Math.max(0, Math.min(top, this.scrollHeight - this.clientHeight));
    this.dispatchEvent(new Event('scroll'));
  }
  /** Focus lands on something inside the log, which the browser scrolls into view. */
  focusOn(part: object, scrolledTo: number): void {
    const event = new Event('focusin');
    Object.defineProperty(event, 'target', { value: part });
    this.dispatchEvent(event);
    this.scrollTo({ top: scrolledTo });
  }
  /** More text streams into the last message. */
  grow(by: number): void {
    this.scrollHeight += by;
    for (const report of changed) report();
    run();
  }
}

const asLog = (log: Log): HTMLElement => log as unknown as HTMLElement;

describe('a chat log', () => {
  test('starts at its end when it opens with history', () => {
    const log = new Log(20, 1200);
    const stop = followLog(asLog(log));
    assert.equal(log.scrollTop, 1000);
    stop();
  });

  test('takes keyboard focus only while it overflows, and leaves a tabindex the page wrote alone', () => {
    const short = new Log(1, 150);
    let stop = followLog(asLog(short));
    assert.equal(short.getAttribute('tabindex'), null);
    short.grow(400);
    assert.equal(short.getAttribute('tabindex'), '0');
    stop();
    assert.equal(short.getAttribute('tabindex'), null, 'undone, it takes its tabindex off');
    const own = new Log(20, 1200);
    own.setAttribute('tabindex', '-1');
    stop = followLog(asLog(own));
    assert.equal(own.getAttribute('tabindex'), '-1');
    stop();
  });

  test('focus moved into an earlier message counts as the reader moving: streamed text no longer pulls it away', () => {
    const log = new Log(20, 1200);
    const stop = followLog(asLog(log));
    const early = log.children[2]?.parts[0] ?? {};
    log.focusOn(early, 120);
    log.grow(60);
    assert.equal(log.scrollTop, 120);
    // Back at the end, it follows again.
    log.scrollTo({ top: log.scrollHeight });
    log.grow(60);
    assert.equal(log.scrollTop, log.scrollHeight - log.clientHeight);
    // Focus in the last message, as on a button in the reply being written, keeps it following.
    log.focusOn(log.lastElementChild?.parts[0] ?? {}, log.scrollTop);
    log.grow(60);
    assert.equal(log.scrollTop, log.scrollHeight - log.clientHeight);
    stop();
  });
});
