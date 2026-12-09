import type { Guide } from '../types.ts';

export const accessibility: Guide = {
  slug: 'accessibility',
  title: 'Accessibility',
  summary:
    'Native elements first, ARIA where they stop, focus you can always see, colours that stay readable, and motion that steps aside when asked.',
  sections: [
    {
      title: 'Native first',
      body: `<p>Crumza builds on what the browser already makes accessible: <code>&lt;button&gt;</code>, <code>&lt;dialog&gt;</code>, <code>&lt;details&gt;</code>, native <code>popover</code>, <code>&lt;select&gt;</code>, checkboxes, radios and <code>&lt;input type="range"&gt;</code>. Keyboard use, focus and the way assistive technology announces them come from the platform.</p>
<p>Where a pattern has no native element, such as tabs, menus, the combobox and the command palette, the component sets the ARIA roles and states and handles the keys the pattern calls for. Each component's page lists its keys and what it does for assistive technology.</p>`,
    },
    {
      title: 'Focus',
      body: `<p>Focus is always visible. It shows the way hover does, with the same tint or plate, rather than as a ring. Dialogs and sheets keep focus inside while open and give it back to what opened them when they close.</p>`,
    },
    {
      title: 'Colour and contrast',
      body: `<p>Every brand keeps four promises in light and dark mode: text at 4.5:1 on every soft background, strong text at 7:1, outlines at 3:1, and labels at 4.5:1 on their fill. A state is never shown by colour alone: it is a word, an icon or a shape as well.</p>
<p>In forced colours, such as Windows' contrast themes, the system replaces every fill, so the parts draw a hairline, choices take the system's highlight, and focus shows as a ring.</p>`,
    },
    {
      title: 'Motion',
      body: `<p>When the system asks for less motion, every spring lands at once and every distance is dropped; fades stay, briefly. A change made from the keyboard lands at once whatever the setting. See <a href="/docs/motion/">Motion</a>.</p>`,
    },
    {
      title: 'Right to left',
      body: `<p>Components are laid out with logical properties and move by the page's direction, so on a page with <code>dir="rtl"</code> they mirror: a sheet from the end comes in from the left, and a plate glides the other way.</p>`,
    },
    {
      title: 'What is yours to provide',
      body: `<ul class="docs-list">
  <li>A label for every control: a <code>&lt;label&gt;</code>, or <code>aria-label</code> where there is no visible one.</li>
  <li>A name for every icon-only button, in <code>aria-label</code>.</li>
  <li>A title for every dialog and sheet, linked with <code>aria-labelledby</code>.</li>
  <li>Text that makes sense on its own in toasts and alerts, which are announced as they arrive.</li>
</ul>`,
    },
  ],
};
