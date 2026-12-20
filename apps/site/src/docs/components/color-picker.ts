import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

const SWATCHES = ['#171717', '#737373', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#2563eb', '#7c3aed'];

/** The words the area reads out, with its two numbers in them. */
const AREA = 'Saturation {saturation}%, brightness {brightness}%';

/** A picker as plain HTML writes it: the area, the two bars, the value row and, with `swatches`, the swatches. */
const picker = (
  value: string,
  swatches: boolean,
): string => `<div class="cz-color" data-value="${value}" data-label-area="${AREA}">
  <div class="cz-color-area" role="slider" tabindex="0" aria-label="Saturation and brightness" aria-valuenow="0"><span class="cz-color-thumb"></span></div>
  <div class="cz-color-bar" data-channel="hue" role="slider" tabindex="0" aria-label="Hue" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"><span class="cz-color-thumb"></span></div>
  <div class="cz-color-bar" data-channel="alpha" role="slider" tabindex="0" aria-label="Opacity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><span class="cz-color-thumb"></span></div>
  <div class="cz-color-row">
    <span class="cz-color-swatch"></span>
    <input class="cz-color-hex" aria-label="Hex" value="${value.slice(1).toUpperCase()}">
    <input class="cz-color-percent" aria-label="Opacity, percent" value="100">${
      swatches
        ? `
    <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-eyedropper aria-label="Pick a colour from the screen">${svg('edit')}</button>`
        : ''
    }
  </div>${
    swatches
      ? `
  <div class="cz-color-swatches">
    ${SWATCHES.map((hex) => `<button type="button" class="cz-color-chip" data-value="${hex}" style="--cz-swatch: ${hex}" aria-label="${hex}"></button>`).join('\n    ')}
  </div>`
      : ''
  }
</div>`;

export const colorPicker: ComponentDoc = {
  slug: 'color-picker',
  name: 'Colour picker',
  group: 'Forms',
  summary:
    'Picks a colour, as design tools do: an area for saturation and brightness, bars for hue and opacity, the value as hex and percent, and swatches. The thumbs have a little weight, and a swatch glides every thumb to it at once.',
  examples: [
    {
      html: `
${picker('#2563eb', true)}`,
      react: `
import { type CSSProperties, useRef } from 'react';
import { behavior } from './crumza/components/color-picker';
import { useBehavior } from './crumza/lib/react';

const SWATCHES = ['#171717', '#737373', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#2563eb', '#7c3aed'];

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, behavior);
  return (
    <div
      ref={ref}
      className="cz-color"
      data-value="#2563eb"
      data-label-area="Saturation {saturation}%, brightness {brightness}%"
    >
      <div className="cz-color-area" role="slider" tabIndex={0} aria-label="Saturation and brightness" aria-valuenow={0}>
        <span className="cz-color-thumb" />
      </div>
      <div className="cz-color-bar" data-channel="hue" role="slider" tabIndex={0} aria-label="Hue" aria-valuemin={0} aria-valuemax={360} aria-valuenow={0}>
        <span className="cz-color-thumb" />
      </div>
      <div className="cz-color-bar" data-channel="alpha" role="slider" tabIndex={0} aria-label="Opacity" aria-valuemin={0} aria-valuemax={100} aria-valuenow={100}>
        <span className="cz-color-thumb" />
      </div>
      <div className="cz-color-row">
        <span className="cz-color-swatch" />
        <input className="cz-color-hex" aria-label="Hex" defaultValue="2563EB" />
        <input className="cz-color-percent" aria-label="Opacity, percent" defaultValue="100" />
        <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-eyedropper="" aria-label="Pick a colour from the screen">
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16z" />
          </svg>
        </button>
      </div>
      <div className="cz-color-swatches">
        {SWATCHES.map((hex) => (
          <button key={hex} type="button" className="cz-color-chip" data-value={hex} style={{ '--cz-swatch': hex } as CSSProperties} aria-label={hex} />
        ))}
      </div>
    </div>
  );
}`,
    },
    {
      title: 'In a colour field',
      description:
        'A <code>.cz-color-field</code> shows a colour and opens a picker in a popover, on its own value; the field follows the picker as it moves. Where the browser has no anchor positioning, the picker is placed beside the field by script and follows it as the page scrolls.',
      layout: 'stack',
      html: `
<button type="button" class="cz-color-field" popovertarget="color-picker-fill" data-value="#16a34a"><span class="cz-color-dot"></span><span class="cz-color-text">16A34A</span><span class="cz-color-opacity">100%</span></button>
<div class="cz-popover" id="color-picker-fill" popover>
  ${picker('#16a34a', false).replace(/\n/g, '\n  ')}
</div>`,
      react: `
import { useRef } from 'react';
import { behavior } from './crumza/components/color-picker';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const field = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  useBehavior(picker, behavior);
  useBehavior(field, behavior);
  return (
    <>
      <button ref={field} type="button" className="cz-color-field" popoverTarget="color-picker-fill" data-value="#16a34a">
        <span className="cz-color-dot" />
        <span className="cz-color-text">16A34A</span>
        <span className="cz-color-opacity">100%</span>
      </button>
      <div className="cz-popover" id="color-picker-fill" popover="auto">
        <div
          ref={picker}
          className="cz-color"
          data-value="#16a34a"
          data-label-area="Saturation {saturation}%, brightness {brightness}%"
        >
              <div className="cz-color-area" role="slider" tabIndex={0} aria-label="Saturation and brightness" aria-valuenow={0}>
            <span className="cz-color-thumb" />
          </div>
          <div className="cz-color-bar" data-channel="hue" role="slider" tabIndex={0} aria-label="Hue" aria-valuemin={0} aria-valuemax={360} aria-valuenow={0}>
            <span className="cz-color-thumb" />
          </div>
          <div className="cz-color-bar" data-channel="alpha" role="slider" tabIndex={0} aria-label="Opacity" aria-valuemin={0} aria-valuemax={100} aria-valuenow={100}>
            <span className="cz-color-thumb" />
          </div>
          <div className="cz-color-row">
            <span className="cz-color-swatch" />
            <input className="cz-color-hex" aria-label="Hex" defaultValue="16A34A" />
            <input className="cz-color-percent" aria-label="Opacity, percent" defaultValue="100" />
          </div>
        </div>
      </div>
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'data-value',
      html: 'data-value',
      values: '#rrggbb, #rrggbbaa',
      description:
        'On the <code>.cz-color</code>, the colour it starts on; on a <code>.cz-color-field</code>, the colour it shows and opens its picker on, kept up to date as the picker moves; on a <code>.cz-color-chip</code>, its colour.',
    },
    {
      name: 'data-label-area',
      html: 'data-label-area',
      values: 'Words with {saturation} and {brightness}',
      description:
        "What the area reads out as its value, in your page's language, such as Saturation {saturation}%, brightness {brightness}%. The behaviour fills in the numbers, from 0 to 100.",
    },
    {
      name: 'data-channel',
      html: 'data-channel',
      values: 'hue, alpha',
      description: 'Which bar a <code>.cz-color-bar</code> is.',
    },
    {
      name: 'data-eyedropper',
      html: 'data-eyedropper',
      values: 'Boolean',
      description:
        'A button that picks a colour from the screen. It is hidden where the browser has no eyedropper; the picker keeps the opacity it had.',
    },
  ],
  html: [
    'A <code>.cz-color</code> holds a <code>.cz-color-area</code>, two <code>.cz-color-bar</code>s (<code>data-channel="hue"</code> and <code>"alpha"</code>), each with a <code>.cz-color-thumb</code>, a <code>.cz-color-row</code> with a <code>.cz-color-swatch</code>, a <code>.cz-color-hex</code> and a <code>.cz-color-percent</code> input, and a <code>.cz-color-swatches</code> of <code>.cz-color-chip</code> buttons. Any part can be left out.',
    'A chip draws the colour in its own <code>--cz-swatch</code>, written inline beside its <code>data-value</code>.',
    'While the colour moves it fires <code>cz:input</code>, and when it settles <code>cz:change</code>, on the <code>.cz-color</code>, bubbling, with <code>detail.value</code> (<code>#rrggbb</code>, or <code>#rrggbbaa</code> below full opacity), <code>detail.hex</code> (<code>#rrggbb</code>) and <code>detail.alpha</code> (0 to 1).',
    'Dispatch <code>cz:color-set</code> on the <code>.cz-color</code> with a hex string as <code>detail</code> to set it from outside, at once; a <code>.cz-color-field</code> does so with its <code>data-value</code> as its picker opens.',
    'The swatch of the colour in force is <code>aria-pressed="true"</code>, the rest <code>"false"</code>; a gliding plate rests on it. A thumb being dragged carries <code>data-dragging</code>.',
    '<code>colorPicker(root)</code> wires one picker and <code>colorField(root)</code> one field, such as one added after <code>enhance()</code> ran; each returns a function that undoes it. <code>parseHex</code>, <code>toHsva</code>, <code>toRgb</code> and <code>toHex</code> convert colours.',
  ],
  keyboard: [
    [
      'Arrow keys',
      'On the area, Left and Right change the saturation and Up and Down the brightness; on a bar, any arrow moves it. With Shift, ten steps at once.',
    ],
    ['Home or End', "Take the area's saturation to none or full, and a bar to its start or its end."],
    ['Enter', 'In the hex or percent field, takes what was typed; a hex it cannot read marks the field invalid.'],
  ],
  accessibility: [
    'The area and the bars are sliders: focusable, named by <code>aria-label</code>, with <code>aria-valuenow</code> kept up to date (the saturation for the area). The area reads its value out in the words of <code>data-label-area</code>, as <code>aria-valuetext</code>.',
    'Swatches are buttons named by their <code>aria-label</code>, with <code>aria-pressed</code> on the one in force. Name the hex and percent fields with <code>aria-label</code>.',
    "The picker holds no words of its own: every name and the area's value words come from your markup.",
    'In forced colours (Windows High Contrast) the colours keep their own, and the swatch in force rings itself.',
  ],
  notes: [
    'Plain HTML and React use the same markup: in React, wire it with <code>useBehavior(ref, behavior)</code> from <code>lib/react</code>, a ref on the <code>.cz-color</code> and one on each <code>.cz-color-field</code>, and follow <code>cz:change</code> with a listener of your own.',
    'With less motion, the thumbs jump to a new colour instead of gliding. Focus never rests on motion alone: a focused thumb paints its rim in the focus colour, and grows as well where motion is on.',
    'One change is told once: Enter in a field and then leaving it fires one <code>cz:change</code>, and a key that leaves the colour as it was fires none. An emptied percent field keeps the opacity and shows it again.',
    'On a touch screen the swatches sit five to a row, 44 px apart each way, so no finger target covers another.',
  ],
  mistakes: [
    '<code>cz:input</code> and <code>cz:change</code> bubble, and other parts fire <code>cz:change</code> too; a listener on a panel or the page should check that <code>event.target</code> is its own <code>.cz-color</code>.',
    'An area with no <code>data-label-area</code> on its <code>.cz-color</code> reads out a bare number; give the words, with <code>{saturation}</code> and <code>{brightness}</code> in them.',
    "React's <code>onChange</code> on the hex field never hears the picker; follow <code>cz:input</code> or <code>cz:change</code> on the <code>.cz-color</code> instead.",
    'A <code>.cz-color-field</code> whose <code>popovertarget</code> names no popover with a <code>.cz-color</code> inside does nothing; point it at the popover around the picker.',
  ],
};
