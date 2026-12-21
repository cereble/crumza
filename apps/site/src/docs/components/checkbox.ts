import type { ComponentDoc } from '../types.ts';

/** The box: a native checkbox, then the tick and the dash it draws. */
const box = (attributes = ''): string =>
  `<span class="cz-box"><input type="checkbox"${attributes}><svg viewBox="0 0 24 24" aria-hidden="true"><path class="cz-tick" d="M5 12.5l4.5 4.5L19 7.5"/><path class="cz-dash" d="M6 12h12"/></svg></span>`;

export const checkbox: ComponentDoc = {
  slug: 'checkbox',
  name: 'Checkbox',
  group: 'Forms',
  summary:
    'Turns one choice on or off. It squeezes under the finger, fills with a little overshoot and draws its tick; unchecking erases it fast.',
  examples: [
    {
      html: `
<label class="cz-check">${box(' checked')}Remember this device</label>`,
      react: `
import { Checkbox } from './crumza/components/checkbox';

export function Example() {
  return <Checkbox defaultChecked>Remember this device</Checkbox>;
}`,
    },
    {
      title: 'With a description',
      description: '<code>description</code> adds a second line at the small size, inside the label.',
      layout: 'stack',
      html: `
<label class="cz-check">${box(' checked')}<span class="cz-check-text">Mentions<small>When someone mentions you in a comment.</small></span></label>
<label class="cz-check">${box()}<span class="cz-check-text">Weekly summary<small>Every Monday, what changed in your projects.</small></span></label>`,
      react: `
import { Checkbox } from './crumza/components/checkbox';

export function Example() {
  return (
    <>
      <Checkbox defaultChecked description="When someone mentions you in a comment.">
        Mentions
      </Checkbox>
      <Checkbox description="Every Monday, what changed in your projects.">Weekly summary</Checkbox>
    </>
  );
}`,
    },
    {
      title: 'Indeterminate',
      description:
        'A box that stands for a group shows a dash while only some of it is checked. <code>indeterminate</code> is a property with no attribute, so in plain HTML a script sets it.',
      layout: 'stack',
      html: `
<label class="cz-check">${box(' id="checkbox-all"')}All notifications</label>
<label class="cz-check">${box(' checked')}Mentions</label>
<label class="cz-check">${box()}Comments</label>
<script>
  document.getElementById('checkbox-all').indeterminate = true;
</script>`,
      react: `
import { useState } from 'react';
import { Checkbox } from './crumza/components/checkbox';

export function Example() {
  const [mentions, setMentions] = useState(true);
  const [comments, setComments] = useState(false);
  const all = mentions && comments;
  return (
    <>
      <Checkbox
        checked={all}
        indeterminate={(mentions || comments) && !all}
        onCheckedChange={(on) => {
          setMentions(on);
          setComments(on);
        }}
      >
        All notifications
      </Checkbox>
      <Checkbox checked={mentions} onCheckedChange={setMentions}>
        Mentions
      </Checkbox>
      <Checkbox checked={comments} onCheckedChange={setComments}>
        Comments
      </Checkbox>
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'checked',
      html: 'checked',
      values: 'true, false',
      description: 'Whether it is checked, when the parent keeps it.',
    },
    {
      name: 'defaultChecked',
      html: 'checked',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts checked, when the checkbox keeps its own state, and after a form reset.',
    },
    {
      name: 'onCheckedChange',
      html: '',
      values: '(checked: boolean) => void',
      description: 'Called with the new state. In plain HTML, follow <code>change</code>.',
    },
    {
      name: 'indeterminate',
      html: '',
      values: 'true, false',
      fallback: 'false',
      description:
        "Some of a group is checked: a dash in place of the tick. In plain HTML, set the input's <code>indeterminate</code> property from a script.",
    },
    {
      name: 'description',
      html: '.cz-check-text small',
      values: 'ReactNode',
      description: 'A second line at the small size.',
    },
  ],
  html: [
    'A native checkbox in a <code>.cz-box</code>, with the tick and the dash drawn in the SVG after it, all inside a <code>&lt;label class="cz-check"&gt;</code>. It needs no script.',
    '<code>input.indeterminate = true</code> shows the dash. A click clears it, so set it again whenever the group changes.',
  ],
  keyboard: [
    ['Space', 'Checks or unchecks it.'],
    ['Tab', 'Moves focus to the next control; the focused box grows a little.'],
  ],
  accessibility: [
    'A native checkbox inside its label, so it is announced as a checkbox, its text and description name it, and a click anywhere on them toggles it.',
    'While indeterminate it is announced as mixed. The tick and the dash are hidden from assistive technology.',
  ],
  notes: [
    'Native props go to the input; <code>className</code> and <code>style</code> go to the label around it.',
    'Checked fills follow <code>data-tone</code>, on the checkbox or on any element around it. <code>disabled</code> fades the box and its text.',
    'Radios come with this item: see <a href="/docs/components/radio-group/">Radio group</a>.',
    'With less motion, the box does not squeeze; the tick still draws.',
  ],
  mistakes: [
    'A <code>Checkbox</code> with <code>checked</code> changes only when you change it; pass <code>onCheckedChange</code>, which gets the new state as a boolean (<code>onChange</code> gets the event), or use <code>defaultChecked</code>.',
    "Writing <code>indeterminate</code> as an attribute does nothing, as HTML has no such attribute; set the input's <code>indeterminate</code> property from a script, and again after each click, which clears it.",
    'An input in a <code>.cz-box</code> without the SVG after it fills when checked but draws no tick; copy the whole <code>.cz-box</code>, with its <code>.cz-tick</code> and <code>.cz-dash</code> paths.',
    'A checkbox with no text has no name; give it an <code>aria-label</code>, which in React goes to the input like every native prop.',
  ],
};
