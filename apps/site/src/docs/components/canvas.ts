import type { ComponentDoc } from '../types.ts';

const labels =
  'data-label-selected="{name} selected" data-label-cleared="Selection cleared" data-label-moved="{name} moved to {x}, {y}" data-label-resized="{name} resized to {w} by {h}" data-label-deleted="{name} deleted" data-label-locked="{name} is locked"';

const object = (name: string, place: string, extra = ''): string =>
  `<div data-cz-select aria-label="${name}" style="${place}; border-radius: var(--cz-radius-md); background: var(--cz-fill-3)"${extra}></div>`;

export const canvas: ComponentDoc = {
  slug: 'canvas',
  name: 'Canvas',
  group: 'Display',
  summary:
    'The boundless surface of a design tool or a whiteboard: it pans and zooms with momentum, and its objects are chosen, moved and resized by pointer and by keys, with a gliding selection, snapping guides, handles and a marquee.',
  examples: [
    {
      layout: 'block',
      description:
        'Objects are placed in world pixels with <code>left</code>, <code>top</code>, <code>width</code> and <code>height</code>. Click to choose one, drag to move it, draw a marquee on empty space, scroll to pan and hold Ctrl or Cmd to zoom. Tab in, and the keys reach every object. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<div class="cz-canvas" aria-label="Board" ${labels} style="block-size: 280px">
  <div class="cz-canvas-world">
    ${object('Brief', 'left: 0; top: 0; width: 200px; height: 120px')}
    ${object('Sketch', 'left: 240px; top: 0; width: 160px; height: 200px')}
    ${object('Notes', 'left: 0; top: 160px; width: 200px; height: 80px')}
  </div>
</div>`,
      react: `
import { useEffect, useRef, useState } from 'react';
import { type CanvasChangeDetail, canvas } from './crumza/components/canvas';
import { useBehavior } from './crumza/lib/react';

const start = [
  { name: 'Brief', left: 0, top: 0, width: 200, height: 120 },
  { name: 'Sketch', left: 240, top: 0, width: 160, height: 200 },
  { name: 'Notes', left: 0, top: 160, width: 200, height: 80 },
];

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const [objects, setObjects] = useState(start);
  useBehavior(ref, canvas);
  // React draws the objects, so React takes them away: Delete is cancelled, and the objects leave the state.
  useEffect(() => {
    const board = ref.current;
    if (!board) return;
    const remove = (event: Event): void => {
      if (event.target !== board) return;
      event.preventDefault();
      const { items } = (event as CustomEvent<CanvasChangeDetail>).detail;
      const gone = new Set(items.map((item) => item.getAttribute('aria-label')));
      setObjects((all) => all.filter((object) => !gone.has(object.name)));
    };
    board.addEventListener('cz:delete', remove);
    return () => board.removeEventListener('cz:delete', remove);
  }, []);
  return (
    <div
      ref={ref}
      className="cz-canvas"
      aria-label="Board"
      data-label-selected="{name} selected"
      data-label-cleared="Selection cleared"
      data-label-moved="{name} moved to {x}, {y}"
      data-label-resized="{name} resized to {w} by {h}"
      data-label-deleted="{name} deleted"
      data-label-locked="{name} is locked"
      style={{ blockSize: 280 }}
    >
      <div className="cz-canvas-world">
        {objects.map(({ name, ...place }) => (
          <div
            key={name}
            data-cz-select
            aria-label={name}
            style={{ ...place, borderRadius: 'var(--cz-radius-md)', background: 'var(--cz-fill-3)' }}
          />
        ))}
      </div>
    </div>
  );
}`,
    },
    {
      title: 'Frames, locks and a zoom control',
      layout: 'block',
      description:
        'An object may hold others, as a frame holds its contents; its <code>.cz-canvas-name</code> sits over its top edge at one size whatever the zoom. <code>data-locked</code> keeps an object, and all it holds, from being chosen or changed; <code>data-hidden</code> hides it. A <code>.cz-zoom</code> names its canvas in <code>data-controls</code>: its <code>data-zoom</code> buttons ask for a view, and its percentage rolls as the zoom changes.',
      html: `
<div class="cz-zoom" data-controls="board-2">
  <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-zoom="out">Zoom out</button>
  <button type="button" class="cz-button cz-zoom-value" data-variant="ghost" data-size="sm" data-zoom="fit"><span data-roll>100%</span></button>
  <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-zoom="in">Zoom in</button>
</div>
<div class="cz-canvas" id="board-2" aria-label="Board" ${labels} style="block-size: 280px">
  <div class="cz-canvas-world">
    <div data-cz-select aria-label="Home" style="left: 0; top: 0; width: 320px; height: 220px; background: var(--cz-fill-2)">
      <span class="cz-canvas-name">Home</span>
      ${object('Heading', 'left: 24px; top: 24px; width: 200px; height: 40px')}
      ${object('Logo', 'left: 24px; top: 88px; width: 96px; height: 96px', ' data-locked')}
    </div>
    ${object('Sticky note', 'left: 360px; top: 0; width: 140px; height: 140px')}
  </div>
</div>`,
      react: `
import { useRef } from 'react';
import { canvas, zoomControl } from './crumza/components/canvas';
import { useBehavior } from './crumza/lib/react';

const tile = { borderRadius: 'var(--cz-radius-md)', background: 'var(--cz-fill-3)' };

export function Example() {
  const board = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  useBehavior(board, canvas);
  useBehavior(zoom, zoomControl);
  return (
    <>
      <div ref={zoom} className="cz-zoom" data-controls="board-2">
        <button type="button" className="cz-button" data-variant="ghost" data-size="sm" data-zoom="out">
          Zoom out
        </button>
        <button type="button" className="cz-button cz-zoom-value" data-variant="ghost" data-size="sm" data-zoom="fit">
          <span data-roll>100%</span>
        </button>
        <button type="button" className="cz-button" data-variant="ghost" data-size="sm" data-zoom="in">
          Zoom in
        </button>
      </div>
      <div
        ref={board}
        className="cz-canvas"
        id="board-2"
        aria-label="Board"
        data-label-selected="{name} selected"
        data-label-cleared="Selection cleared"
        data-label-moved="{name} moved to {x}, {y}"
        data-label-resized="{name} resized to {w} by {h}"
        data-label-deleted="{name} deleted"
        data-label-locked="{name} is locked"
        style={{ blockSize: 280 }}
      >
        <div className="cz-canvas-world">
          <div data-cz-select aria-label="Home" style={{ left: 0, top: 0, width: 320, height: 220, background: 'var(--cz-fill-2)' }}>
            <span className="cz-canvas-name">Home</span>
            <div data-cz-select aria-label="Heading" style={{ left: 24, top: 24, width: 200, height: 40, ...tile }} />
            <div data-cz-select data-locked aria-label="Logo" style={{ left: 24, top: 88, width: 96, height: 96, ...tile }} />
          </div>
          <div data-cz-select aria-label="Sticky note" style={{ left: 360, top: 0, width: 140, height: 140, ...tile }} />
        </div>
      </div>
    </>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-canvas</code> and <code>.cz-zoom</code>. <code>canvas(root)</code> and <code>zoomControl(root)</code> wire one each and return a function that undoes it: every attribute and style the canvas wrote comes off, the selection marks too, and no frame or event fires after.',
    "The canvas holds one <code>.cz-canvas-world</code>, and the world holds the objects: any element with <code>data-cz-select</code>, placed absolutely in world pixels. An object may hold other objects. The canvas writes the view as the world's <code>transform</code> and as <code>--cz-canvas-zoom</code>, <code>--cz-canvas-x</code> and <code>--cz-canvas-y</code> on itself, which the dot grid reads.",
    'The first view fits everything, once the canvas shows: one inside a closed tab or dialog fits as that opens. <code>data-zoom</code> on the canvas starts it at that zoom instead, with the world\'s offset in <code>data-x</code> and <code>data-y</code>. <code>data-tool="hand"</code> makes every drag pan, for a hand tool.',
    'A choice that changes what is chosen fires <code>cz:select</code> on the canvas with <code>{ items }</code> (the type <code>CanvasSelectDetail</code>), and marks each chosen object with <code>data-selected</code> and <code>aria-selected="true"</code>. A drag or the arrows fire <code>cz:move</code>, a handle or Alt with the arrows <code>cz:resize</code>, both with <code>{ items }</code> (<code>CanvasChangeDetail</code>). Each view change fires <code>cz:zoom</code> with <code>{ zoom, x, y }</code> (<code>CanvasZoomDetail</code>). All of them bubble.',
    'Delete fires <code>cz:delete</code> with <code>{ items }</code>, cancelable: cancel it to keep the objects; otherwise they leave the page. An app that draws the objects itself, in React or with any other renderer, must cancel <code>cz:delete</code> and remove the objects from its own state, since its renderer owns those elements and breaks when they go behind its back; the React example above does.',
    'A page chooses objects by dispatching <code>cz:select-items</code> on the canvas with an array of them as its detail, say from a layers panel, and asks for a view with <code>cz:zoom-to</code> and a <code>ZoomRequest</code>: a zoom such as <code>2</code>, or <code>in</code>, <code>out</code>, <code>fit</code> or <code>selection</code>. <code>cz:select-items</code> chooses quietly and leaves out locked and hidden objects.',
    "<code>data-locked</code> on an object, or on one around it, lets the pointer pass through it and keeps it from being chosen or changed; one locked while chosen leaves the selection. <code>data-hidden</code> hides an object and takes it out of the keys' reach.",
    "The words the canvas says go on it, in the page's language: <code>data-label-selected</code>, <code>data-label-cleared</code>, <code>data-label-moved</code>, <code>data-label-resized</code>, <code>data-label-deleted</code> and <code>data-label-locked</code>. In each, <code>{name}</code> is the objects' names (joined as a list in the page's language when there are several), <code>{count}</code> how many, and <code>{x}</code>, <code>{y}</code>, <code>{w}</code> and <code>{h}</code> where they are: one object's own place and size, or the box around several.",
    "A <code>.cz-zoom</code> takes its canvas's id in <code>data-controls</code>. A click on any of its buttons with <code>data-zoom</code> (<code>in</code>, <code>out</code>, <code>fit</code>, <code>selection</code> or a number), or on a row with <code>data-zoom</code> in a <code>.cz-menu</code> one of its buttons opens, asks the canvas for that view. Its <code>.cz-zoom-value</code> (or a <code>[data-roll]</code> inside it) shows the zoom as a percentage in the page's language.",
  ],
  keyboard: [
    [
      'Tab or Shift+Tab',
      'Into the canvas, onto the chosen object or the first (the last coming back); then from object to object in reading order, a frame before what it holds, and out of the canvas past either end.',
    ],
    ['Home or End', 'Goes to the first or last object.'],
    [
      'Enter or Space',
      'Chooses the object the keys are on. With Shift, adds it or takes it out. Space chooses as it is let go.',
    ],
    [
      'Arrow keys',
      'Nudge the selection a pixel, ten with Shift. With nothing chosen, they go from object to object, mirrored on a right-to-left page.',
    ],
    [
      'Alt+arrow keys',
      'Resize the selection: right and down grow it, left and up shrink it, a pixel or ten with Shift.',
    ],
    ['Delete or Backspace', 'Fires <code>cz:delete</code> for the selection.'],
    ['Escape', 'Clears the selection.'],
    ['Space, held', 'Pans with the pointer while the canvas has focus.'],
    ['Cmd or Ctrl with 0, 1, 2, + or −', 'Actual size, fit everything, fit the selection, zoom in, zoom out.'],
  ],
  accessibility: [
    'The canvas is a listbox that chooses many: the behaviour gives it <code>role="listbox"</code> (unless it has a role), <code>aria-multiselectable="true"</code> and <code>tabindex="0"</code>. Name it with <code>aria-label</code>.',
    'Every object is an option, with <code>aria-selected</code>, and <code>aria-disabled="true"</code> when locked. Since an option inside an option reads as plain text, the canvas owns them all in reading order with <code>aria-owns</code>, frames and what they hold alike, and gives an id to any object without one.',
    'Focus stays on the canvas; <code>aria-activedescendant</code> names the object the keys are on, and a plate in the focus colour shows it.',
    'Name each object with <code>aria-label</code> (or <code>aria-labelledby</code>). Without one, a frame is named by its <code>.cz-canvas-name</code> and anything else by its text.',
    "Each move, resize, selection and delete is said politely, a moment after the last change, in the canvas's own words (see In plain HTML). A selection the page makes with <code>cz:select-items</code> is not said.",
    'The selection box, its handles, the guides and the marquee are hidden from assistive technology.',
  ],
  notes: [
    'Wheel and trackpad scrolling over the canvas pan it rather than the page. On a scrolling page, give it a height that leaves room around it.',
    "Moves and resizes are the person's own changes to the objects' inline styles: undoing the behaviour keeps them. In React, read them from <code>cz:move</code> and <code>cz:resize</code> into your state, or leave the positions to the DOM.",
    "The size under the selection is written in the page's language, with its digits.",
  ],
  mistakes: [
    'Every event the canvas fires bubbles, and a canvas and a split view both fire <code>cz:resize</code>, with different details, as other parts share <code>cz:select</code>: a canvas in a split pane, as a design tool lays them out, is the case to expect. A listener should check that <code>event.target</code> is its own canvas before it reads the detail.',
    'In React, or with any renderer that draws the objects, a <code>cz:delete</code> that is not cancelled takes away elements the renderer still holds, and its next update fails; cancel it and remove the objects from state.',
    'A canvas without <code>aria-label</code>, or objects without names, reads as a list of nothing; name both.',
    'Objects placed with margins or transforms land in the wrong place: place them only with <code>left</code>, <code>top</code>, <code>width</code> and <code>height</code>.',
    "Without <code>data-label-selected</code> and the other words it says, the canvas warns on the console and stays silent; write them all in the page's language.",
    "A <code>.cz-zoom</code> whose <code>data-controls</code> does not name the canvas's id does nothing; give the canvas an id.",
  ],
};
