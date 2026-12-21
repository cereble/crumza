import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const titlebar: ComponentDoc = {
  slug: 'titlebar',
  name: 'Title bar',
  group: 'Navigation',
  summary:
    "The bar across the top of a frameless desktop window: it drags the window, lays out the window buttons the platform's own way, and shows the title and its state.",
  examples: [
    {
      layout: 'block',
      description:
        'Without <code>data-platform</code> the bar asks <code>platform()</code> and takes that layout: three lights at the start on macOS, caption buttons at the end on Windows and Linux. The window buttons fire <code>cz:window</code>. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<header class="cz-titlebar">
  <div class="cz-window-controls">
    <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
    <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
    <button type="button" class="cz-window-button" data-action="maximize" aria-label="Zoom"></button>
  </div>
  <div class="cz-titlebar-start">
    <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Toggle the sidebar">${svg('sidebar')}</button>
  </div>
  <div class="cz-titlebar-title"><span>Launch plan</span><span class="cz-titlebar-state">Edited</span></div>
  <div class="cz-titlebar-end">
    <button type="button" class="cz-button" data-size="sm">Share</button>
  </div>
</header>`,
      react: `
import { useEffect, useRef } from 'react';
import { titlebar, type WindowDetail } from './crumza/components/titlebar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  useBehavior(ref, titlebar);
  useEffect(() => {
    const bar = ref.current;
    // Handle a window button yourself: cancel the event, and the bar leaves the window to you.
    const onWindow = (event: Event) => {
      const { action } = (event as CustomEvent<WindowDetail>).detail;
      if (action === 'close') {
        event.preventDefault();
        console.log('Save first, then close');
      }
    };
    bar?.addEventListener('cz:window', onWindow);
    return () => bar?.removeEventListener('cz:window', onWindow);
  }, []);
  return (
    <header ref={ref} className="cz-titlebar">
      <div className="cz-window-controls">
        <button type="button" className="cz-window-button" data-action="close" aria-label="Close" />
        <button type="button" className="cz-window-button" data-action="minimize" aria-label="Minimize" />
        <button type="button" className="cz-window-button" data-action="maximize" aria-label="Zoom" />
      </div>
      <div className="cz-titlebar-start">
        <button type="button" className="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Toggle the sidebar">
          ${jsx('sidebar')}
        </button>
      </div>
      <div className="cz-titlebar-title">
        <span>Launch plan</span>
        <span className="cz-titlebar-state">Edited</span>
      </div>
      <div className="cz-titlebar-end">
        <button type="button" className="cz-button" data-size="sm">
          Share
        </button>
      </div>
    </header>
  );
}`,
    },
    {
      title: 'Each platform',
      layout: 'stack',
      description:
        'Write <code>data-platform</code> (<code>mac</code>, <code>windows</code> or <code>linux</code>) to fix the layout, as a screenshot or a test wants. On Windows the title follows the start; elsewhere it sits in the middle of the window.',
      html: `
<header class="cz-titlebar" data-platform="windows">
  <div class="cz-window-controls">
    <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
    <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
    <button type="button" class="cz-window-button" data-action="maximize" aria-label="Maximize"></button>
  </div>
  <div class="cz-titlebar-title"><span>Launch plan</span></div>
</header>
<header class="cz-titlebar" data-platform="linux">
  <div class="cz-window-controls">
    <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
    <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
    <button type="button" class="cz-window-button" data-action="maximize" aria-label="Maximize"></button>
  </div>
  <div class="cz-titlebar-title"><span>Launch plan</span></div>
</header>`,
      react: `
import { useRef } from 'react';
import { titlebar } from './crumza/components/titlebar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  useBehavior(ref, titlebar);
  return (
    <header ref={ref} className="cz-titlebar" data-platform="windows">
      <div className="cz-window-controls">
        <button type="button" className="cz-window-button" data-action="close" aria-label="Close" />
        <button type="button" className="cz-window-button" data-action="minimize" aria-label="Minimize" />
        <button type="button" className="cz-window-button" data-action="maximize" aria-label="Maximize" />
      </div>
      <div className="cz-titlebar-title">
        <span>Launch plan</span>
      </div>
    </header>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-titlebar</code>. <code>titlebar(root)</code> wires one and returns a function that undoes it, taking back the platform and the state it wrote.',
    '<code>platform()</code> returns <code>mac</code>, <code>windows</code> or <code>linux</code>, read from <code>navigator.userAgentData.platform</code> where the browser has it and <code>navigator.platform</code> elsewhere; an iPhone or iPad counts as <code>mac</code>, and a browser that says nothing too. Without <code>data-platform</code> the bar writes what <code>platform()</code> returns into it, and its styles lay the buttons out from that.',
    "Each <code>.cz-window-button</code> has a <code>data-action</code>: <code>close</code>, <code>minimize</code> or <code>maximize</code>. A click fires <code>cz:window</code> on the bar, bubbling and cancelable, with <code>{ action }</code> (the type <code>WindowDetail</code>). When nothing cancels it, the bar calls <code>window.windowControls.close()</code>, <code>minimize()</code> or <code>toggleMaximize()</code>, which the desktop shell's preload script provides; cancel it to handle the window yourself.",
    "On macOS a double-click on the bar, away from its controls, fires <code>cz:window</code> with <code>maximize</code>, as the platform's own bar zooms the window. Windows does that by itself.",
    'While the window is in the background the bar carries <code>data-inactive</code>, and its chrome greys out.',
    "The bar is the window's drag region (<code>-webkit-app-region: drag</code>); its buttons, links, fields, tabs and anything focusable are not.",
  ],
  accessibility: [
    "The window buttons are native buttons named by their own <code>aria-label</code>, in the page's language. macOS calls the third one Zoom; Windows and Linux call it Maximize.",
    'Use a <code>header</code> for the bar, or give it a role; the title is plain text, read in order.',
  ],
  notes: [
    'On a touch screen each window button keeps a 44 pixel target, and the buttons stand apart by what their targets need.',
    'On macOS the focused light paints itself in the focus colour with its own mark showing; the other two keep their resting look, and all three marks show together only under the pointer.',
    'In a browser tab, with no <code>window.windowControls</code>, the buttons fire <code>cz:window</code> and do nothing else.',
  ],
  mistakes: [
    'Window buttons without <code>aria-label</code> are empty to a screen reader, since their glyphs are drawn by styles; name each one.',
    'A control in the bar that is not a button, link, field, tab or focusable element drags the window instead of taking the click; give it a <code>tabindex</code> or a role.',
    "<code>cz:window</code> bubbles, so listening for it on <code>document</code> without checking <code>event.target</code> mixes up two windows' bars on one page; listen on the bar, or check that <code>event.target</code> is your own.",
  ],
};
