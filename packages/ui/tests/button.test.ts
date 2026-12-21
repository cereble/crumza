import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setButtonState } from '../src/components/button.ts';

/** Just enough of a button for setButtonState: its attributes and its dataset. */
function button(attributes: Record<string, string> = {}): HTMLElement & { readonly attrs: Map<string, string> } {
  const attrs = new Map(Object.entries(attributes));
  return {
    attrs,
    dataset: {},
    getAttribute: (name: string) => attrs.get(name) ?? null,
    hasAttribute: (name: string) => attrs.has(name),
    setAttribute: (name: string, value: string) => void attrs.set(name, String(value)),
    removeAttribute: (name: string) => void attrs.delete(name),
  } as unknown as HTMLElement & { readonly attrs: Map<string, string> };
}

test('busy disables the button for assistive technology, and back to its label it is usable again', () => {
  const save = button();
  setButtonState(save, 'busy');
  assert.equal(save.dataset.state, 'busy');
  assert.equal(save.getAttribute('aria-busy'), 'true');
  assert.equal(save.getAttribute('aria-disabled'), 'true');
  setButtonState(save, 'done');
  assert.equal(save.dataset.state, 'done');
  assert.equal(save.hasAttribute('aria-busy'), false);
  assert.equal(save.hasAttribute('aria-disabled'), false);
  setButtonState(save, null);
  assert.equal(save.dataset.state, undefined);
});

test('leaving busy keeps the aria-disabled the page wrote, rather than taking it away', () => {
  const locked = button({ 'aria-disabled': 'true' });
  setButtonState(locked, 'busy');
  setButtonState(locked, 'busy');
  setButtonState(locked, null);
  assert.equal(locked.getAttribute('aria-disabled'), 'true');

  const open = button({ 'aria-disabled': 'false' });
  setButtonState(open, 'busy');
  assert.equal(open.getAttribute('aria-disabled'), 'true');
  setButtonState(open, 'done');
  assert.equal(open.getAttribute('aria-disabled'), 'false');
});
