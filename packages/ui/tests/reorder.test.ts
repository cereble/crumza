import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { dropLine, dropPosition, moveIndex, planDrag, type Span, wheelShift } from '../src/lib/reorder.ts';

// Four items 100 px wide with 10 px between them, as a left-to-right page lays them out, and as a right-to-left page
// does: the first item on the right, the rest following to the left.
const ltr: Span[] = [0, 110, 220, 330].map((start) => ({ start, end: start + 100 }));
const rtl: Span[] = [330, 220, 110, 0].map((start) => ({ start, end: start + 100 }));

describe('planDrag', () => {
  test('a held item follows the pointer and the neighbours it passes stand aside toward where it was', () => {
    const plan = planDrag(ltr, 0, 120);
    assert.equal(plan.shift, 120);
    assert.equal(plan.to, 1);
    assert.deepEqual(plan.offsets, [120, -110, 0, 0]);
  });

  test('right to left: dragging the first item along the strip, leftwards, passes its neighbours', () => {
    // The old clamp took the first and last centres as low and high, so here the item jumped to the far end at once.
    const plan = planDrag(rtl, 0, -120);
    assert.equal(plan.shift, -120);
    assert.equal(plan.to, 1);
    assert.deepEqual(plan.offsets, [-120, 110, 0, 0]);
  });

  test('right to left: a small move stays a small move', () => {
    const plan = planDrag(rtl, 1, -20);
    assert.equal(plan.shift, -20);
    assert.equal(plan.to, 1);
  });

  test('right to left: dragging toward the start, rightwards, lands before the items passed', () => {
    const plan = planDrag(rtl, 3, 250);
    assert.equal(plan.to, 1);
    assert.deepEqual(plan.offsets, [0, -110, -110, 250]);
  });

  test('the held item stops at the centre of the last item, whichever way the list runs', () => {
    assert.equal(planDrag(ltr, 0, 1000).shift, 330);
    assert.equal(planDrag(ltr, 0, -50).shift, 0);
    assert.equal(planDrag(rtl, 0, -1000).shift, -330);
    assert.equal(planDrag(rtl, 0, 50).shift, 0);
    assert.equal(planDrag(rtl, 0, -1000).to, 3);
  });

  test('with edges as bounds the held item stops where its edge meets the end of the strip', () => {
    // A narrow tab among wider ones: it may go until its own edge meets the strip's edge, past the last centre.
    const tabs: Span[] = [
      { start: 300, end: 340 },
      { start: 200, end: 300 },
      { start: 100, end: 200 },
    ];
    assert.equal(planDrag(tabs, 0, -1000, { bounds: 'edges' }).shift, -200);
    assert.equal(planDrag(tabs, 0, 1000, { bounds: 'edges' }).shift, 0);
    assert.equal(planDrag(tabs, 0, -1000, { bounds: 'edges' }).to, 2);
  });

  test('a wide tab still reaches the first place past a narrow one', () => {
    // Kept to the strip's edges alone, its centre could never reach the narrow tab's centre.
    const tabs: Span[] = [
      { start: 0, end: 40 },
      { start: 50, end: 250 },
    ];
    assert.equal(planDrag(tabs, 1, -1000, { bounds: 'edges' }).to, 0);
    const rtlTabs: Span[] = [
      { start: 260, end: 300 },
      { start: 50, end: 250 },
    ];
    assert.equal(planDrag(rtlTabs, 1, 1000, { bounds: 'edges' }).to, 0);
  });

  test('one item, or none held, never moves', () => {
    assert.deepEqual(planDrag([{ start: 0, end: 50 }], 0, 80), { shift: 0, to: 0, offsets: [0] });
    assert.deepEqual(planDrag(ltr, -1, 80), { shift: 0, to: -1, offsets: [0, 0, 0, 0] });
  });
});

describe('wheelShift', () => {
  test('an upright wheel scrolls a strip along its reading direction', () => {
    assert.equal(wheelShift(0, 40, false), 40);
    // Right to left, scrollLeft runs from 0 at the start to negative values toward the end.
    assert.equal(wheelShift(0, 40, true), -40);
    assert.equal(wheelShift(0, -40, true), 40);
  });

  test('a sideways wheel is left to the browser', () => {
    assert.equal(wheelShift(30, 10, false), null);
    assert.equal(wheelShift(30, 30, true), null);
  });
});

describe('moveIndex', () => {
  test('in a row, the arrow along the reading direction moves on, mirrored right to left', () => {
    assert.equal(moveIndex('ArrowRight', 1, 4, { orientation: 'horizontal' }), 2);
    assert.equal(moveIndex('ArrowLeft', 1, 4, { orientation: 'horizontal' }), 0);
    assert.equal(moveIndex('ArrowRight', 1, 4, { orientation: 'horizontal', rtl: true }), 0);
    assert.equal(moveIndex('ArrowLeft', 1, 4, { orientation: 'horizontal', rtl: true }), 2);
  });

  test('in a column, up and down move and never swap', () => {
    assert.equal(moveIndex('ArrowDown', 1, 4, { orientation: 'vertical', rtl: true }), 2);
    assert.equal(moveIndex('ArrowUp', 1, 4, { orientation: 'vertical' }), 0);
  });

  test('at an end the item stays, and keys across the list do not move it', () => {
    assert.equal(moveIndex('ArrowRight', 3, 4, { orientation: 'horizontal' }), 3);
    assert.equal(moveIndex('ArrowUp', 0, 4, { orientation: 'vertical' }), 0);
    assert.equal(moveIndex('ArrowUp', 1, 4, { orientation: 'horizontal' }), null);
    assert.equal(moveIndex('ArrowLeft', 1, 4, { orientation: 'vertical' }), null);
    assert.equal(moveIndex('Home', 1, 4, { orientation: 'vertical' }), null);
  });
});

describe('dropPosition', () => {
  test('a leaf takes a drop before its upper half and after its lower half', () => {
    assert.equal(dropPosition(0.3, { folder: false, open: false }), 'before');
    assert.equal(dropPosition(0.7, { folder: false, open: false }), 'after');
  });

  test('a folder takes it inside from its middle, and an open folder from its lower quarter too', () => {
    assert.equal(dropPosition(0.1, { folder: true, open: false }), 'before');
    assert.equal(dropPosition(0.5, { folder: true, open: false }), 'inside');
    assert.equal(dropPosition(0.9, { folder: true, open: false }), 'after');
    assert.equal(dropPosition(0.9, { folder: true, open: true }), 'inside');
  });
});

describe('dropLine', () => {
  test('left to right it starts past the indent and runs to 4 px from the right edge', () => {
    assert.deepEqual(dropLine(2, 12, 300, false), { left: 48, width: 248 });
  });

  test('right to left it mirrors: from 4 px off the left edge to the indent on the right', () => {
    assert.deepEqual(dropLine(2, 12, 300, true), { left: 4, width: 248 });
    assert.deepEqual(dropLine(0, 12, 300, true), { left: 4, width: 272 });
  });

  test('a tree narrower than the indent draws no line', () => {
    assert.equal(dropLine(10, 12, 100, true).width, 0);
    assert.equal(dropLine(10, 12, 100, false).width, 0);
  });
});
