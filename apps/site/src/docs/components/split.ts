import type { ComponentDoc } from '../types.ts';

export const split: ComponentDoc = {
  slug: 'split',
  name: 'Split view',
  group: 'Navigation',
  summary:
    'Panes side by side or stacked, with a handle between them that resizes one: dragged past a limit it stretches like rubber and springs back, and a collapsible pane snaps shut.',
  examples: [
    {
      layout: 'block',
      description:
        'The pane with <code>data-size</code> keeps that many pixels; the others share the rest. Drag the handle, or Tab to it and use the arrows. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<div class="cz-split" data-label-resize="Resize" style="block-size: 220px; background: var(--cz-fill-1)">
  <section class="cz-pane" id="files" data-size="200" data-min="140" data-max="320" data-collapsible aria-label="Files" style="background: var(--cz-fill-2)"></section>
  <hr class="cz-split-handle" aria-label="Resize the files">
  <section class="cz-pane" aria-label="Editor"></section>
</div>
<button type="button" class="cz-button" data-variant="soft" data-size="sm" data-cz-pane-toggle="files">Files</button>`,
      react: `
import { useRef } from 'react';
import { split } from './crumza/components/split';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, split);
  return (
    <>
      <div ref={ref} className="cz-split" data-label-resize="Resize" style={{ blockSize: 220, background: 'var(--cz-fill-1)' }}>
        <section
          className="cz-pane"
          id="files"
          data-size="200"
          data-min="140"
          data-max="320"
          data-collapsible
          aria-label="Files"
          style={{ background: 'var(--cz-fill-2)' }}
        />
        <hr className="cz-split-handle" aria-label="Resize the files" />
        <section className="cz-pane" aria-label="Editor" />
      </div>
      <button type="button" className="cz-button" data-variant="soft" data-size="sm" data-cz-pane-toggle="files">
        Files
      </button>
    </>
  );
}`,
    },
    {
      title: 'Stacked and remembered',
      layout: 'block',
      description:
        '<code>data-orientation="vertical"</code> stacks the panes. <code>data-persist</code> keeps each pane\'s size, and whether it is shut, under that key. A pane after its handle works the same way, shrinking as the handle moves toward it.',
      html: `
<div class="cz-split" data-orientation="vertical" data-persist="docs-editor" data-label-resize="Resize" style="block-size: 260px; background: var(--cz-fill-1)">
  <section class="cz-pane" aria-label="Editor"></section>
  <hr class="cz-split-handle">
  <section class="cz-pane" data-size="96" data-min="64" data-collapsible aria-label="Terminal" style="background: var(--cz-fill-2)"></section>
</div>`,
      react: `
import { useRef } from 'react';
import { split } from './crumza/components/split';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, split);
  return (
    <div
      ref={ref}
      className="cz-split"
      data-orientation="vertical"
      data-persist="docs-editor"
      data-label-resize="Resize"
      style={{ blockSize: 260, background: 'var(--cz-fill-1)' }}
    >
      <section className="cz-pane" aria-label="Editor" />
      <hr className="cz-split-handle" />
      <section
        className="cz-pane"
        data-size="96"
        data-min="64"
        data-collapsible
        aria-label="Terminal"
        style={{ background: 'var(--cz-fill-2)' }}
      />
    </div>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-split</code>. <code>split(root)</code> wires one and returns a function that undoes it: every attribute and size it wrote comes off, and a drag in progress ends.',
    'Each <code>hr.cz-split-handle</code> resizes the <code>.cz-pane</code> beside it that has <code>data-size</code>, the one before it if both do. <code>data-size</code> is the first size in pixels; <code>data-min</code> and <code>data-max</code> are the limits (the least is 120 pixels unless the first size is smaller, and may be 0; the most always leaves 160 pixels for the rest); <code>data-collapsible</code> lets it shut. A pane without an id gets one.',
    'A button anywhere with <code>data-cz-pane-toggle="pane-id"</code> opens and shuts that pane, and carries its state in <code>aria-expanded</code>. A page does the same by dispatching <code>cz:pane</code> on the document with <code>{ id, collapsed }</code> (the type <code>PaneRequest</code>); leave <code>collapsed</code> out to toggle.',
    'A pane that settles at a new size, opens or shuts fires <code>cz:resize</code> on itself, bubbling, with <code>{ pane, size, collapsed }</code> (the type <code>ResizeDetail</code>).',
    'A shut pane carries <code>data-collapsed</code> and <code>inert</code>; one coming back carries <code>data-opening</code> for a moment, so what is inside can arrive in turn. While a handle is dragged it carries <code>data-dragging</code> and the split <code>data-resizing</code>.',
    "A handle is named by its own <code>aria-label</code>. One without a name takes the split's <code>data-label-resize</code>, in the page's language.",
  ],
  keyboard: [
    [
      'Arrow keys',
      'On a handle, move it 8 pixels the way the arrow points, 40 with Shift: left and right beside panes, up and down between stacked ones. On a right-to-left page the panes run from the right, so the arrows still move the handle the way they point.',
    ],
    ['Home or End', 'Shrink the pane to its least size, or grow it to its most.'],
    ['Enter', 'Shuts the pane, or opens it again, when it is collapsible.'],
  ],
  accessibility: [
    'Each handle becomes a focusable <code>role="separator"</code> with <code>aria-orientation</code>, <code>aria-controls</code> naming its pane, and <code>aria-valuenow</code>, <code>aria-valuemin</code> and <code>aria-valuemax</code> in pixels.',
    'A shut pane is <code>inert</code>, so neither focus nor a screen reader reaches what is hidden in it.',
    'Name each pane with <code>aria-label</code>, and each handle with what it resizes.',
  ],
  notes: [
    'A double-click on a handle puts its pane back at its first size.',
    'Dragged past half its least size, a collapsible pane snaps shut, and pulling the handle back out opens it again.',
  ],
  mistakes: [
    'A split view and a canvas both fire a bubbling <code>cz:resize</code>, with different details: a canvas in one of the panes, as a design tool lays them out, is the case to expect. A listener should check that <code>event.target</code> is its own pane (a <code>.cz-pane</code>) before it reads the detail.',
    'A handle that is not a direct child of the <code>.cz-split</code>, or has no <code>.cz-pane[data-size]</code> beside it, does nothing; keep them siblings.',
    "Two splits with the same <code>data-persist</code> key overwrite each other's sizes; give each its own.",
    'A pane toggle whose <code>data-cz-pane-toggle</code> names no pane id does nothing; give the pane an id.',
  ],
};
