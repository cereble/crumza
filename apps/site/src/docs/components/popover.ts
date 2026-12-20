import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const popover: ComponentDoc = {
  slug: 'popover',
  name: 'Popover',
  group: 'Overlays',
  summary: `A small panel tied to a button, on the native popover. It grows out of the button's side as a light blur clears, its contents settle in turn, and it leaves quicker than it came.`,
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="popover-share" style="anchor-name: --popover-share">${svg('share')}Share</button>
<div class="cz-popover" id="popover-share" popover style="position-anchor: --popover-share">
  <h3>Share this board</h3>
  <p>Anyone with the link can view it. Only members can edit.</p>
  <button type="button" class="cz-button" data-variant="solid" data-size="sm" style="margin-top: 12px">${svg('copy')}Copy link</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Popover, PopoverContent, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        ${jsx('share')}
        Share
      </PopoverTrigger>
      <PopoverContent>
        <h3>Share this board</h3>
        <p>Anyone with the link can view it. Only members can edit.</p>
        <Button size="sm" style={{ marginTop: 12 }}>
          ${jsx('copy')}
          Copy link
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,
    },
    {
      title: 'Closing from inside',
      description:
        'A button in the panel can close it: in React through <code>open</code> and <code>onOpenChange</code>, in plain HTML with <code>popovertarget</code> and <code>popovertargetaction="hide"</code>.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="popover-archive" style="anchor-name: --popover-archive">Archive board</button>
<div class="cz-popover" id="popover-archive" popover style="position-anchor: --popover-archive">
  <p>Archive this board? Members keep read access.</p>
  <div style="display: flex; gap: 6px; margin-top: 12px">
    <button type="button" class="cz-button" data-variant="solid" data-size="sm" popovertarget="popover-archive" popovertargetaction="hide">Archive</button>
    <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-size="sm" popovertarget="popover-archive" popovertargetaction="hide">Cancel</button>
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Popover, PopoverContent, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger variant="soft" tone="neutral">
        Archive board
      </PopoverTrigger>
      <PopoverContent>
        <p>Archive this board? Members keep read access.</p>
        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
          <Button size="sm" onClick={() => setOpen(false)}>
            Archive
          </Button>
          <Button variant="ghost" tone="neutral" size="sm" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,
    },
  ],
  props: [
    {
      name: 'open',
      html: '',
      values: 'true, false',
      description: `Whether it is open, when the parent keeps it. In plain HTML, the panel's <code>showPopover()</code> and <code>hidePopover()</code>.`,
    },
    {
      name: 'defaultOpen',
      html: '',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts open, when the popover keeps its own state.',
    },
    {
      name: 'onOpenChange',
      html: '',
      values: '(open) => void',
      description:
        'Called when it opens or closes: by its trigger, a click outside or Escape too. With <code>open</code> given, the panel only asks: it opens and closes as <code>open</code> says, so a parent that ignores the ask keeps it as it is.',
    },
    {
      name: 'side (PopoverContent)',
      html: 'data-side',
      values: 'below, above',
      fallback: 'below',
      description:
        'The side of the trigger it opens on. It flips to the other side when there is no room. In plain HTML, <code>data-side="above"</code> on the panel.',
    },
    {
      name: 'align (PopoverContent)',
      html: 'data-align',
      values: 'start, center, end',
      fallback: 'start',
      description:
        'The edge of the trigger it lines up with. In plain HTML, <code>data-align="center"</code> or <code>data-align="end"</code> on the panel.',
    },
    {
      name: 'container (PopoverContent)',
      html: '',
      values: 'an element',
      description: `An element to render it in, such as a scaled preview, so it takes that element's zoom, theme and direction. It still shows in the top layer.`,
    },
  ],
  html: [
    `Tie the panel to its trigger: the trigger names the panel's <code>id</code> in <code>popovertarget</code>, and the two share an anchor name, <code>anchor-name</code> on the trigger and <code>position-anchor</code> on the panel.`,
    '<code>enhance()</code> wires every <code>.cz-popover</code>. <code>popover(panel)</code> wires one and returns a function that undoes it.',
    'While the panel is open its trigger carries <code>data-open</code>, so a <code>.cz-chevron</code> icon in the button turns.',
    '<code>data-side="above"</code> on the panel opens it above its trigger, and <code>data-align="center"</code> or <code>data-align="end"</code> lines it up with the trigger\'s centre or end; the stylesheet reads both, and so does the behaviour.',
    'Where CSS anchor positioning is missing, the behaviour places the panel by script, on the side and at the edge asked for, on the other side where there is no room, and keeps it there as the page scrolls.',
    'Undoing the behaviour closes an open panel and takes <code>data-open</code> off its trigger.',
    '<code>data-at</code> on the panel, with no value, says your own script places it, as a <a href="/docs/components/context-menu/">context menu</a> does at the pointer: the behaviour then sets neither the corner it grows from nor its place below the trigger.',
    '<code>data-placed</code> on the panel, with no value, says a script of yours keeps it in place, as a colour field does for its picker beside it: the behaviour still sets the corner it grows from, and leaves the placing to you.',
  ],
  keyboard: [
    ['Enter or Space', 'On the trigger, opens or closes the popover.'],
    ['Escape', 'Closes it.'],
  ],
  accessibility: [
    'A native popover: the browser shows it in the top layer and closes it on Escape or a click outside.',
    'The panel has no role of its own. Give what is in it a name: a label for a field, <code>aria-label</code> for an icon-only button.',
  ],
  notes: [
    '<code>Popover</code> holds the open state and draws nothing; <code>PopoverTrigger</code> and <code>PopoverContent</code>, or a <a href="/docs/components/menu/">Menu</a>, go inside. <code>PopoverTrigger</code> is a Button, so it takes <code>variant</code>, <code>tone</code> and <code>size</code>.',
    'Inside a <code>Popover</code>, <code>usePopover()</code> gives <code>open</code> and <code>setOpen</code>, whether the parent keeps the state (<code>controlled</code>), and the <code>id</code> and <code>anchor</code> that a trigger of your own takes as its <code>popoverTarget</code> and its <code>anchor-name</code>.',
  ],
};
