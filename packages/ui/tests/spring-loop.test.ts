import assert from 'node:assert/strict';
import { beforeEach, describe, test } from 'node:test';

// Just enough of a browser for the shared frame loop: frames run only when the test asks, so it can see whether the
// loop asked for another one. Set before the motion modules load, since they read `window` once.
const frames: FrameRequestCallback[] = [];
let reduced = false;
const page = { closest: () => null };
const quiet = { closest: (selector: string) => (selector.includes('reduce') ? page : null) };
Object.assign(globalThis, {
  window: globalThis,
  document: { documentElement: page },
  matchMedia: () => ({
    get matches() {
      return reduced;
    },
  }),
  requestAnimationFrame: (callback: FrameRequestCallback) => frames.push(callback),
});
const { Spring, SPRING } = await import('../src/lib/motion/spring.ts');
const { countTo, readNumber, roll } = await import('../src/lib/motion/effects.ts');
const { edgePlate } = await import('../src/lib/motion/plate.ts');

let clock = 0;
/** Runs the frames asked for, one 60 Hz frame at a time, until none is asked for or `limit` have run. */
const run = (limit = 10_000): number => {
  let count = 0;
  while (frames.length > 0 && count < limit) {
    clock += 1000 / 60;
    for (const frame of frames.splice(0)) frame(clock);
    count += 1;
  }
  return count;
};

beforeEach(() => {
  run();
  reduced = false;
});

describe('the shared frame loop', () => {
  test('stops once every spring rests, and runs while any moves', () => {
    const a = new Spring(0);
    const b = new Spring(0, { config: SPRING.lively });
    a.to(100);
    b.to(-40);
    assert.equal(frames.length, 1, 'one loop for both springs');
    const count = run();
    assert.ok(count > 10 && count < 200, `${count} frames`);
    assert.equal(frames.length, 0, 'no frame asked for once both rest');
    assert.ok(a.resting && b.resting);
    assert.equal(a.value, 100);
    assert.equal(b.value, -40);
  });

  test('keeps its value and writes nothing for a target that is not a finite number', () => {
    for (const target of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      const seen: number[] = [];
      const spring = new Spring(4, { onUpdate: (value) => seen.push(value) });
      spring.to(target);
      assert.equal(frames.length, 0, `${target}`);
      assert.ok(spring.resting);
      assert.equal(spring.value, 4);
      assert.equal(spring.target, 4);
      assert.deepEqual(seen, [], `${target} writes nothing`);
    }
  });

  test('never starts for a spring that could not settle', () => {
    const cases: [number, { stiffness: number; damping: number }][] = [
      [10, { stiffness: 400, damping: 0 }],
      [10, { stiffness: 0, damping: 30 }],
      [10, { stiffness: -5, damping: 30 }],
    ];
    for (const [target, config] of cases) {
      const spring = new Spring(0);
      spring.to(target, config);
      assert.equal(frames.length, 0, `${target} with ${JSON.stringify(config)}`);
      assert.ok(spring.resting);
      assert.ok(Object.is(spring.value, target));
    }
  });

  test('a spring whose state is no longer a number lands on its next finite target', () => {
    const spring = new Spring(Number.NaN);
    spring.to(5);
    assert.equal(frames.length, 0);
    assert.equal(spring.value, 5);
  });

  test('stays stable and comes to rest for any stiffness and damping', () => {
    for (const config of [
      { stiffness: 200, damping: 520 },
      { stiffness: 300_000, damping: 900 },
      { stiffness: 260_000, damping: 10 },
      { stiffness: 1e12, damping: 5 },
    ]) {
      const seen: number[] = [];
      const spring = new Spring(0, { onUpdate: (value) => seen.push(value) });
      spring.to(100, config);
      run(60 * 120);
      assert.ok(
        seen.every((value) => Number.isFinite(value) && Math.abs(value) < 1e4),
        `${JSON.stringify(config)} stays bounded`,
      );
      if (config.stiffness < 1e6) {
        assert.equal(frames.length, 0, `${JSON.stringify(config)} rests`);
        assert.equal(spring.value, 100);
      }
      spring.jump(0);
    }
    assert.equal(frames.length, 0);
  });
});

describe('onRest', () => {
  test('fires on every landing: settling, jump, stop in flight and reduced motion', () => {
    let rests = 0;
    const spring = new Spring(0, { onRest: () => rests++ });
    spring.to(10);
    run();
    assert.equal(rests, 1, 'settled');
    spring.jump(4);
    assert.equal(rests, 2, 'jumped');
    spring.to(50);
    run(3);
    spring.stop();
    assert.equal(rests, 3, 'stopped in flight');
    spring.stop();
    assert.equal(rests, 3, 'a stop at rest is no landing');
    assert.equal(run(), 1, 'the frame already asked for finds nothing to move, and asks for no more');
    reduced = true;
    spring.to(80);
    assert.equal(rests, 4, 'reduced motion lands at once');
    assert.equal(frames.length, 0);
  });

  test('an edge plate lands at once inside a subtree that asks for less motion', async () => {
    const style: Record<string, string> = {};
    const element = { ...quiet, style } as unknown as HTMLElement;
    const plate = edgePlate(element);
    plate.move({ l: 10, t: 20, r: 110, b: 70 });
    assert.equal(frames.length, 0, 'no spring runs');
    await new Promise<void>((resolve) => queueMicrotask(resolve));
    assert.deepEqual(style, { translate: '10px 20px', width: '100px', height: '50px' });
  });

  test('honours reduced motion on the element a spring moves', () => {
    const spring = new Spring(0, { element: quiet as unknown as Element });
    spring.to(30);
    assert.equal(frames.length, 0);
    assert.equal(spring.value, 30);
  });

  test('a listener that throws stops only its own spring', () => {
    const errors: unknown[] = [];
    const original = globalThis.queueMicrotask;
    globalThis.queueMicrotask = (task) => {
      try {
        task();
      } catch (error) {
        errors.push(error);
      }
    };
    try {
      const broken = new Spring(0, {
        onUpdate: () => {
          throw new Error('listener');
        },
      });
      const fine = new Spring(0);
      broken.to(10);
      fine.to(10);
      run();
      assert.ok(broken.resting);
      assert.equal(fine.value, 10);
      assert.equal(frames.length, 0);
      assert.ok(errors.length >= 1);
    } finally {
      globalThis.queueMicrotask = original;
    }
  });
});

describe('countTo', () => {
  const element = (text = ''): HTMLElement => ({ textContent: text, closest: () => null }) as unknown as HTMLElement;

  test('a second call turns the same count, keeping its speed', () => {
    const shown = element('0');
    countTo(shown, 1000);
    run(6);
    const before = readNumber(shown.textContent ?? '');
    countTo(shown, 2000);
    run(1);
    const after = readNumber(shown.textContent ?? '');
    assert.ok(before > 0 && after > before, `${before} then ${after}: it carried on`);
    run();
    assert.equal(shown.textContent, (2000).toLocaleString());
    assert.equal(frames.length, 0);
  });

  test("an earlier call's stop leaves a later count running", () => {
    const shown = element('0');
    const first = countTo(shown, 500);
    run(3);
    countTo(shown, 800);
    first();
    run();
    assert.equal(shown.textContent, (800).toLocaleString());
  });

  test('a stop and a new count at once, as a React effect reruns, keeps the speed', async () => {
    const shown = element('0');
    const stop = countTo(shown, 1000);
    run(6);
    const before = readNumber(shown.textContent ?? '');
    stop();
    countTo(shown, 2000, { from: before });
    await Promise.resolve();
    run(1);
    assert.ok(readNumber(shown.textContent ?? '') > before + 10, 'still moving at speed');
    run();
  });

  test('a stop on its own stops the count', async () => {
    const shown = element('0');
    const stop = countTo(shown, 1000);
    run(3);
    stop();
    await Promise.resolve();
    const at = shown.textContent;
    run();
    assert.equal(shown.textContent, at);
  });

  test('starts from the number it last showed, whatever the locale wrote', () => {
    const shown = element('0');
    countTo(shown, 1234, { format: (value) => Math.round(value).toLocaleString('de-DE') });
    run();
    assert.equal(shown.textContent, '1.234');
    countTo(shown, 1240, { format: (value) => Math.round(value).toLocaleString('de-DE') });
    run(1);
    assert.ok(readNumber(shown.textContent ?? '', 'de-DE') >= 1234);
    run();
  });
});

describe('numbers in the language of the page', () => {
  /** An element inside `lang`, on a page that asks for less motion when `still`. */
  const inside = (lang: string, text: string, still = false): HTMLElement =>
    ({
      textContent: text,
      dataset: {},
      closest: (selector: string) =>
        selector === '[lang]' ? { getAttribute: () => lang } : still && selector.includes('reduce') ? page : null,
    }) as unknown as HTMLElement;

  test('a count reads and writes the number as the page does, whatever the browser speaks', () => {
    const shown = inside('de', '1.250');
    countTo(shown, 2000);
    run(1);
    assert.ok(readNumber(shown.textContent ?? '', 'de') >= 1250, `${shown.textContent} carries on from 1.250`);
    run();
    assert.equal(shown.textContent, '2.000');
  });

  test('a count that lands on zero from below writes 0, never -0', () => {
    const shown = inside('en', '-3');
    countTo(shown, -0.2);
    run();
    assert.equal(shown.textContent, '0');
  });

  test('a roll goes on from the words shown, also where the page changed them since the last roll', async () => {
    const shown = inside('en', '1', true);
    await roll(shown, '3');
    assert.equal(shown.textContent, '3');
    shown.textContent = '5';
    await roll(shown, '3');
    assert.equal(shown.textContent, '3', 'asked for 3 again, it shows 3');
  });
});

describe('reading a number people wrote', () => {
  test('understands group and decimal marks by locale', () => {
    assert.equal(readNumber('1,234.5'), 1234.5);
    assert.equal(readNumber('1.234,5', 'de-DE'), 1234.5);
    assert.equal(readNumber('1\u202f234,5', 'fr-FR'), 1234.5);
    assert.equal(readNumber('\u22123.5 kg'), -3.5);
    assert.equal(readNumber('$12'), 12);
    assert.ok(Number.isNaN(readNumber('none')));
  });

  test('takes the sign from a minus anywhere before the digits, and brackets as negative', () => {
    assert.equal(readNumber('-$1,200.00', 'en-US'), -1200);
    assert.equal(readNumber('$-5', 'en-US'), -5);
    assert.equal(readNumber('\u22123', 'en-US'), -3);
    assert.equal(readNumber('($3.00)', 'en-US'), -3);
    assert.equal(readNumber('-1.234,5 €', 'de-DE'), -1234.5);
    // A minus after the number, or one bracket alone, is not a sign.
    assert.equal(readNumber('5 - 3', 'en-US'), 5);
    assert.equal(readNumber('(3 items', 'en-US'), 3);
  });
});
