import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { fit, translateOf } from '../src/lib/motion/glide.ts';
import { springStep } from '../src/lib/motion/spring.ts';
import { sameWords } from '../src/lib/motion/tooltips.ts';
import { owns } from '../src/lib/motion/transitions.ts';

describe('the gliding plate', () => {
  test('stretches freely up to its limit, then shows only that much about the moving centre', () => {
    assert.deepEqual(fit(10, 50, 100), [10, 40]);
    assert.deepEqual(fit(0, 300, 100), [100, 100]);
    assert.deepEqual(fit(50, 40, 100), [50, 0]);
  });

  test('reads a percentage translate as a share of the box, not as pixels', () => {
    assert.deepEqual(translateOf('0px 100%', 80, 24), [0, 24]);
    assert.deepEqual(translateOf('-50% 6px', 80, 24), [-40, 6]);
    assert.deepEqual(translateOf('12px', 80, 24), [12, 0]);
    assert.deepEqual(translateOf('none', 80, 24), [0, 0]);
  });
});

describe('a spring step', () => {
  test('stays bounded for heavy damping and great stiffness, where fixed 4 ms steps grew without end', () => {
    for (const config of [
      { stiffness: 200, damping: 520 },
      { stiffness: 300_000, damping: 900 },
      { stiffness: 260_000, damping: 10 },
    ]) {
      let x = 0;
      let v = 0;
      for (let frame = 0; frame < 600; frame++) {
        [x, v] = springStep(x, v, 1, config, 1 / 60);
        assert.ok(Math.abs(x) < 10, `${JSON.stringify(config)} at frame ${frame}: ${x}`);
      }
    }
  });
});

describe('a tip that repeats its item', () => {
  test('is told apart by its words, case and spacing aside', () => {
    assert.ok(sameWords('Search', ' search '));
    assert.ok(sameWords('Save  file', 'save file'));
    assert.ok(!sameWords('Search', 'Search the docs'));
  });
});

describe('the place a link in a bar marks', () => {
  const link = (pathname: string, search = '') => ({ pathname, search });

  test('a link owns its own path and the whole segments under it', () => {
    assert.ok(owns(link('/docs'), '/docs'));
    assert.ok(owns(link('/docs'), '/docs/button'));
    assert.ok(owns(link('/docs/'), '/docs/button'));
    assert.ok(!owns(link('/docs'), '/docsearch'));
  });

  test('the root owns only itself, and a link with a query owns nothing by path', () => {
    assert.ok(owns(link('/'), '/'));
    assert.ok(!owns(link('/'), '/docs'));
    assert.ok(!owns(link('/docs', '?tab=1'), '/docs'));
  });
});
