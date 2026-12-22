import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const inspector: ComponentDoc = {
  slug: 'inspector',
  name: 'Inspector',
  group: 'Forms',
  summary:
    'The property panel of a design tool or a site builder: a head naming the selection, then sections that fold on a spring, each a column of labelled rows.',
  examples: [
    {
      layout: 'block',
      description:
        'Sections are <code>details</code>: a press on a heading folds its section on a spring, and its rows arrive one after another as it opens. Actions in a heading are buttons of their own. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<aside class="cz-inspector" aria-label="Properties" style="block-size: 320px; inline-size: 280px">
  <div class="cz-inspector-head">${svg('file')}<span>Hero image</span></div>
  <details class="cz-inspector-section" open>
    <summary class="cz-inspector-heading">Size</summary>
    <div class="cz-inspector-body">
      <div class="cz-inspector-row"><label class="cz-inspector-label" for="inspector-width">Width</label><input class="cz-input" id="inspector-width" value="640" inputmode="numeric"></div>
      <div class="cz-inspector-row"><label class="cz-inspector-label" for="inspector-height">Height</label><input class="cz-input" id="inspector-height" value="360" inputmode="numeric"></div>
    </div>
  </details>
  <details class="cz-inspector-section" open>
    <summary class="cz-inspector-heading">Fill
      <span class="cz-inspector-actions">
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Add a fill">${svg('plus')}</button>
      </span>
    </summary>
    <div class="cz-inspector-body">
      <div class="cz-inspector-row"><label class="cz-inspector-label" for="inspector-colour">Colour</label><input class="cz-input" id="inspector-colour" value="#2563EB"></div>
    </div>
  </details>
  <details class="cz-inspector-section">
    <summary class="cz-inspector-heading">Export</summary>
    <div class="cz-inspector-body">
      <button type="button" class="cz-button" data-variant="soft" data-size="sm">Export the image</button>
    </div>
  </details>
</aside>`,
      react: `
import { useId, useRef } from 'react';
import { Button } from './crumza/components/button';
import { Input } from './crumza/components/input';
import { inspector } from './crumza/components/inspector';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  useBehavior(ref, inspector);
  return (
    <aside ref={ref} className="cz-inspector" aria-label="Properties" style={{ blockSize: 320, inlineSize: 280 }}>
      <div className="cz-inspector-head">
        ${jsx('file')}
        <span>Hero image</span>
      </div>
      <details className="cz-inspector-section" open>
        <summary className="cz-inspector-heading">Size</summary>
        <div className="cz-inspector-body">
          <div className="cz-inspector-row">
            <label className="cz-inspector-label" htmlFor={\`\${id}-width\`}>
              Width
            </label>
            <Input id={\`\${id}-width\`} defaultValue="640" inputMode="numeric" />
          </div>
          <div className="cz-inspector-row">
            <label className="cz-inspector-label" htmlFor={\`\${id}-height\`}>
              Height
            </label>
            <Input id={\`\${id}-height\`} defaultValue="360" inputMode="numeric" />
          </div>
        </div>
      </details>
      <details className="cz-inspector-section" open>
        <summary className="cz-inspector-heading">
          Fill
          <span className="cz-inspector-actions">
            <Button variant="ghost" icon size="sm" aria-label="Add a fill">
              ${jsx('plus')}
            </Button>
          </span>
        </summary>
        <div className="cz-inspector-body">
          <div className="cz-inspector-row">
            <label className="cz-inspector-label" htmlFor={\`\${id}-colour\`}>
              Colour
            </label>
            <Input id={\`\${id}-colour\`} defaultValue="#2563EB" />
          </div>
        </div>
      </details>
      <details className="cz-inspector-section">
        <summary className="cz-inspector-heading">Export</summary>
        <div className="cz-inspector-body">
          <Button variant="soft" size="sm">
            Export the image
          </Button>
        </div>
      </details>
    </aside>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-inspector</code>. <code>inspector(root)</code> wires one and returns a function that undoes it.',
    '<code>.cz-inspector-head</code> names the selection: an icon, then its name in a <code>span</code>, cut short with an ellipsis when it is long.',
    'A section is <code>details.cz-inspector-section</code> holding <code>summary.cz-inspector-heading</code> and a <code>.cz-inspector-body</code>. A press on the heading folds the section on a spring, its rows arriving one after another as it opens; while it folds it carries <code>data-opening</code> or <code>data-closing</code>, and a press then takes it back from where it got to. Sections added later fold like the first ones. A section written as any other element, a <code>div</code>, stays open and draws no chevron.',
    '<code>.cz-inspector-row</code> lays out one property: a <code>.cz-inspector-label</code>, then its control or controls. The label takes the tone while its row holds focus.',
    '<code>.cz-inspector-actions</code> at the end of a heading holds its buttons, quiet until the pointer is over the section or focus is in it, and always shown on a touch screen. They keep their own behaviour, motion or not: a <code>popovertarget</code> opens its popover and a submit button submits its form, and the section stays as it is.',
  ],
  keyboard: [
    ['Enter or Space', 'On a heading, folds or unfolds its section. From the keyboard it lands at once.'],
    ['Tab', 'Moves through the headings, the actions and the controls of the open sections.'],
  ],
  accessibility: [
    'Sections are native <code>details</code> and <code>summary</code>, so each heading is a button that says whether its section is open.',
    'Name the panel with <code>aria-label</code> on the <code>aside</code>, and every icon button with its own <code>aria-label</code>.',
    'Tie each <code>.cz-inspector-label</code> to its control: a <code>label</code> with <code>for</code>, or a <code>label</code> around both.',
  ],
  notes: [
    'In React, render the markup and wire it with <code>useBehavior(ref, inspector)</code>. Keep the section’s <code>open</code> attribute out of React state, or the behaviour and React will fold it against each other; read the <code>toggle</code> event instead.',
    'The panel scrolls on its own and keeps its scroll from passing to the page.',
    'With reduced motion, or from the keyboard, sections fold at once, as <code>details</code> do.',
  ],
  mistakes: [
    'A heading written as a plain <code>div</code> inside <code>details</code> leaves the section unreachable; the heading must be the <code>summary</code>.',
    'Rows put straight into the section, outside <code>.cz-inspector-body</code>, fold without the spring and arrive at once; wrap them in the body.',
    'An action button that is not inside <code>.cz-inspector-actions</code> folds its section as it is pressed; put heading buttons in the actions.',
  ],
};
