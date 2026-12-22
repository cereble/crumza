import { icon } from '../blocks/kit.ts';
import { share, toasts, wireWindow } from './chrome.ts';

/**
 * A design tool, built from Crumza's desktop parts: a frameless title bar, layers with show and lock toggles, a
 * canvas with two frames of a website, a floating tool dock, and an inspector of scrub fields and a colour field.
 * The frames are the document being designed, so they keep their own light colours in either mode.
 */

interface Thing {
  readonly id: string;
  readonly name: string;
  readonly icon: string;
  readonly box: readonly [number, number, number, number];
  readonly body?: string;
  readonly kind?: string;
}
interface Frame extends Thing {
  readonly children: readonly Thing[];
}

const FRAMES: readonly Frame[] = [
  {
    id: 'desk',
    name: 'Home, desktop',
    icon: 'i-frame',
    box: [0, 0, 1200, 760],
    children: [
      { id: 'nav', name: 'Navigation', icon: 'i-frame', box: [0, 0, 1200, 72], kind: 'nav' },
      {
        id: 'title',
        name: 'Heading',
        icon: 'i-type',
        box: [96, 150, 560, 128],
        kind: 'title',
        body: 'Get paid for your best work.',
      },
      {
        id: 'lede',
        name: 'Lede',
        icon: 'i-type',
        box: [96, 300, 480, 56],
        kind: 'lede',
        body: 'Harbor drafts, sends and chases invoices for small studios, so you can get back to the work.',
      },
      { id: 'cta', name: 'Button', icon: 'i-square', box: [96, 384, 176, 48], kind: 'cta', body: 'Start free' },
      { id: 'art', name: 'Hero image', icon: 'i-image', box: [712, 128, 392, 312], kind: 'art' },
      {
        id: 'card-1',
        name: 'Card, drafts',
        icon: 'i-square',
        box: [96, 520, 320, 176],
        kind: 'card',
        body: 'Drafts write themselves',
      },
      {
        id: 'card-2',
        name: 'Card, reminders',
        icon: 'i-square',
        box: [440, 520, 320, 176],
        kind: 'card',
        body: 'Polite reminders, on time',
      },
      {
        id: 'card-3',
        name: 'Card, payouts',
        icon: 'i-square',
        box: [784, 520, 320, 176],
        kind: 'card',
        body: 'Paid straight to your bank',
      },
    ],
  },
  {
    id: 'phone',
    name: 'Home, phone',
    icon: 'i-frame',
    box: [1320, 0, 390, 760],
    children: [
      { id: 'p-nav', name: 'Navigation', icon: 'i-frame', box: [0, 0, 390, 60], kind: 'nav' },
      {
        id: 'p-title',
        name: 'Heading',
        icon: 'i-type',
        box: [24, 104, 342, 132],
        kind: 'title p',
        body: 'Get paid for your best work.',
      },
      {
        id: 'p-lede',
        name: 'Lede',
        icon: 'i-type',
        box: [24, 252, 342, 72],
        kind: 'lede',
        body: 'Harbor drafts, sends and chases invoices for small studios.',
      },
      { id: 'p-cta', name: 'Button', icon: 'i-square', box: [24, 344, 342, 48], kind: 'cta', body: 'Start free' },
      { id: 'p-art', name: 'Hero image', icon: 'i-image', box: [24, 416, 342, 296], kind: 'art' },
    ],
  },
];

const place = ([x, y, w, h]: readonly [number, number, number, number]): string =>
  `left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px`;

const details: Record<string, [string, string]> = {
  'card-1': ['i-edit', 'Turn your hours into an invoice without retyping a line.'],
  'card-2': ['i-bell', 'Schedule a friendly follow-up before the payment is due.'],
  'card-3': ['i-money', 'Accept cards or a transfer in your client’s own currency.'],
};
const statement = `<div class="dz-statement"><span>Payments this month</span><strong>$8,510</strong>
  <svg viewBox="0 0 210 60" fill="none" aria-hidden="true"><path d="M3 56Q15 50 22 51T50 39T78 40T116 26T149 26T179 16T207 3" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
</div><span class="dz-paid">${icon('i-check-circle')}Invoice paid</span>`;

const objectHtml = (thing: Thing): string => {
  const inner =
    thing.kind === 'nav'
      ? '<span class="dz-logo">Harbor</span><span>Product</span><span>Pricing</span><span>Customers</span><span class="dz-nav-cta">Sign in</span>'
      : thing.kind === 'card'
        ? `${icon(details[thing.id]?.[0] ?? 'i-file')}<strong>${thing.body}</strong><span>${details[thing.id]?.[1] ?? ''}</span>`
        : thing.kind === 'art'
          ? statement
          : (thing.body ?? '');
  return `<div class="dz dz-${thing.kind?.split(' ')[0] ?? 'box'}${thing.kind?.includes(' p') ? ' dz-small' : ''}" data-cz-select data-id="${thing.id}" aria-label="${thing.name}" style="${place(thing.box)}">${inner}</div>`;
};

const canvasHtml = FRAMES.map(
  (
    frame,
  ) => `<div class="dz-frame" data-cz-select data-id="${frame.id}" aria-label="${frame.name}" style="${place(frame.box)}">
      <span class="cz-canvas-name">${frame.name}</span>
      ${frame.children.map(objectHtml).join('\n      ')}
    </div>`,
).join('\n    ');

const actions = `<span class="cz-tree-actions">
  <button type="button" class="cz-tree-action" data-action="locked" aria-pressed="false" aria-label="Lock" tabindex="-1">${icon('i-unlock')}${icon('i-lock')}</button>
  <button type="button" class="cz-tree-action" data-action="hidden" aria-pressed="false" aria-label="Hide" tabindex="-1">${icon('i-eye')}${icon('i-eye-off')}</button>
</span>`;

const layer = (thing: Thing, selected = false): string =>
  `<li class="cz-tree-item" role="treeitem" tabindex="${selected ? 0 : -1}" aria-selected="${selected}" data-layer="${thing.id}"><span class="cz-tree-row">${icon(thing.icon)}<span class="cz-tree-label">${thing.name}</span>${actions}</span></li>`;

const layers = FRAMES.map(
  (
    frame,
    i,
  ) => `<li class="cz-tree-item" role="treeitem" tabindex="-1" aria-selected="false" aria-expanded="${i === 0}" data-layer="${frame.id}">
          <span class="cz-tree-row">${icon(frame.icon)}<span class="cz-tree-label">${frame.name}</span>${actions}</span>
          <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
          <ul role="group">
            ${frame.children.map((child) => layer(child, child.id === 'title')).join('\n            ')}
          </ul>
        </li>`,
).join('\n        ');

const scrub = (id: string, label: string, value: number, extra = ''): string =>
  `<label class="cz-scrub"><span class="cz-scrub-handle">${label}</span><input class="cz-scrub-input" id="${id}" value="${value}" aria-label="${id.replace('insp-', '')}"${extra}></label>`;

const SWATCHES = [
  '#171717',
  '#737373',
  '#e5e5e5',
  '#ffffff',
  '#dc2626',
  '#ea580c',
  '#ca8a04',
  '#16a34a',
  '#0891b2',
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#f59e0b',
  '#10b981',
  '#6366f1',
  '#64748b',
];

/** The design tool's window. `id` keeps its parts' ids apart when it shows more than once on a page. */
export const designApp = (id = 'design'): string => `
<div class="app app-design" data-app="design" id="${id}">
  <header class="cz-titlebar">
    <div class="cz-window-controls">
      <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
      <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
      <button type="button" class="cz-window-button" data-action="maximize" aria-label="Zoom"></button>
    </div>
    <div class="cz-titlebar-start">
      <button type="button" class="cz-button" data-variant="ghost" data-size="sm" aria-haspopup="menu" popovertarget="${id}-main">${icon('i-layers')}<span>Harbor site</span>${icon('i-chevron', 'cz-chevron')}</button>
    </div>
    <div class="cz-titlebar-title"><span>Home</span><span class="cz-titlebar-state">Saved</span></div>
    <div class="cz-titlebar-end">
      <div class="cz-zoom" data-controls="${id}-canvas">
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-zoom="out" aria-label="Zoom out" data-tip="Zoom out">${icon('i-minus')}</button>
        <button type="button" class="cz-button cz-zoom-value" data-variant="ghost" data-size="sm" aria-haspopup="menu" popovertarget="${id}-zoom"><span data-roll>100%</span></button>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-zoom="in" aria-label="Zoom in" data-tip="Zoom in">${icon('i-plus')}</button>
      </div>
      ${share}
    </div>
  </header>

  <div class="cz-split app-body" data-persist="${id}-panes">
    <section class="cz-pane" id="${id}-layers" data-size="240" data-min="180" data-max="360" data-collapsible aria-label="Layers">
      <nav class="cz-sidebar" aria-label="Layers">
        <div class="cz-sidebar-head"><span class="cz-sidebar-title">Layers</span></div>
        <!-- biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: the WAI-ARIA tree pattern on a list, readable without script -->
        <ul class="cz-tree" role="tree" aria-label="Layers" aria-multiselectable="true" data-toggle="chevron" id="${id}-tree" data-label-rename="Rename {name}" data-label-moved="{name}, moved to {position} of {total}">
        ${layers}
        </ul>
      </nav>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the layers">

    <section class="cz-pane app-stage" aria-label="Canvas">
      <div class="cz-canvas" id="${id}-canvas" aria-label="Canvas" data-loop="canvas"
        data-label-selected="{name} selected" data-label-cleared="Selection cleared" data-label-moved="{name} moved to {x}, {y}"
        data-label-resized="{name} resized to {w} by {h}" data-label-deleted="{name} deleted" data-label-locked="{name} is locked">
        <div class="cz-canvas-world">
    ${canvasHtml}
        </div>
      </div>
      <div class="cz-toolbar app-dock" role="toolbar" aria-label="Tools" data-tips>
        <!-- biome-ignore lint/a11y/useSemanticElements: a group inside a toolbar, as WAI-ARIA writes it -->
        <div class="cz-toolbar-group" role="group" aria-label="Tool" data-single id="${id}-tools">
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="true" data-value="move" aria-label="Move" data-tip="Move V">${icon('i-cursor')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="frame" aria-label="Frame" data-tip="Frame F">${icon('i-frame')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="rect" aria-label="Rectangle" data-tip="Rectangle R">${icon('i-square')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="ellipse" aria-label="Ellipse" data-tip="Ellipse O">${icon('i-circle')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="pen" aria-label="Pen" data-tip="Pen P">${icon('i-pen')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="text" aria-label="Text" data-tip="Text T">${icon('i-type')}</button>
          <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="hand" aria-label="Hand" data-tip="Hand H">${icon('i-hand')}</button>
        </div>
      </div>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the inspector">

    <section class="cz-pane" id="${id}-inspector" data-size="264" data-min="232" data-max="360" data-collapsible aria-label="Inspector">
      <aside class="cz-inspector" aria-label="Properties">
        <div class="cz-inspector-head">${icon('i-type')}<span id="${id}-selection">Heading</span></div>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Position</summary>
          <div class="cz-inspector-body">
            <div class="cz-toolbar" role="toolbar" aria-label="Align">
              <!-- biome-ignore lint/a11y/useSemanticElements: a group inside a toolbar, as WAI-ARIA writes it -->
              <div class="cz-toolbar-group" role="group" aria-label="Align" data-single>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="true" aria-label="Align left">${icon('i-align-left')}</button>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="false" aria-label="Align centre">${icon('i-align-center')}</button>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="false" aria-label="Align right">${icon('i-align-right')}</button>
              </div>
            </div>
            <div class="cz-scrub-row">${scrub(`${id}-x`, 'X', 96)}${scrub(`${id}-y`, 'Y', 150)}</div>
            <div class="cz-scrub-row">${scrub(`${id}-w`, 'W', 560, ' data-min="1"')}${scrub(`${id}-h`, 'H', 128, ' data-min="1"')}</div>
            <div class="cz-scrub-row">${scrub(`${id}-r`, 'R', 0, ' data-min="0" data-max="64"')}${scrub(`${id}-o`, 'O', 100, ' data-min="0" data-max="100"')}</div>
          </div>
        </details>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Text</summary>
          <div class="cz-inspector-body">
            <div class="cz-scrub-row">${scrub(`${id}-size`, 'Aa', 48, ' data-min="8" data-max="200"')}${scrub(`${id}-line`, 'Lh', 56, ' data-min="8" data-max="240"')}</div>
          </div>
        </details>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Fill</summary>
          <div class="cz-inspector-body">
            <button type="button" class="cz-color-field" popovertarget="${id}-fill" data-value="#171717"><span class="cz-color-dot"></span><span class="cz-color-text">171717</span><span class="cz-color-opacity">100%</span></button>
          </div>
        </details>
        <details class="cz-inspector-section">
          <summary class="cz-inspector-heading">Export</summary>
          <div class="cz-inspector-body">
            <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-export-selection>Export the selection</button>
          </div>
        </details>
      </aside>
    </section>
  </div>
  ${toasts}
</div>

<div class="cz-popover" id="${id}-fill" popover>
  <div class="cz-color" data-value="#171717" data-label-area="Saturation {saturation}%, brightness {brightness}%">
    <div class="cz-color-area" role="slider" tabindex="0" aria-label="Saturation and brightness" aria-valuenow="0"><span class="cz-color-thumb"></span></div>
    <div class="cz-color-bar" data-channel="hue" role="slider" tabindex="0" aria-label="Hue" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"><span class="cz-color-thumb"></span></div>
    <div class="cz-color-bar" data-channel="alpha" role="slider" tabindex="0" aria-label="Opacity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><span class="cz-color-thumb"></span></div>
    <div class="cz-color-row">
      <span class="cz-color-swatch"></span>
      <input class="cz-color-hex" aria-label="Hex" value="171717">
      <input class="cz-color-percent" aria-label="Opacity, percent" value="100">
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-eyedropper aria-label="Pick a colour from the screen">${icon('i-pen')}</button>
    </div>
    <div class="cz-color-swatches">
      ${SWATCHES.map((hex) => `<button type="button" class="cz-color-chip" data-value="${hex}" style="--cz-swatch: ${hex}" aria-label="${hex}"></button>`).join('')}
    </div>
  </div>
</div>

<div class="cz-popover cz-menu" id="${id}-zoom" popover role="menu" aria-label="Zoom">
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="in">Zoom in<span class="cz-menu-hint">⌘+</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="out">Zoom out<span class="cz-menu-hint">⌘−</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="fit">Zoom to fit<span class="cz-menu-hint">⌘1</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="selection">Zoom to selection<span class="cz-menu-hint">⌘2</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="0.5">50%</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="1">100%<span class="cz-menu-hint">⌘0</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-zoom="2">200%</button>
</div>

<div class="cz-popover cz-menu" id="${id}-main" popover role="menu" aria-label="Harbor site">
  <button type="button" class="cz-menu-item" role="menuitem" data-toast="Two frames exported">${icon('i-download')}Export frames<span class="cz-menu-hint">⇧⌘E</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-fit>${icon('i-frame')}Zoom to fit<span class="cz-menu-hint">⌘1</span></button>
</div>`;

/**
 * Plays the design tool: the layers and the canvas select together, the inspector follows the selection and
 * changes it, the colour field fills it, and the tool dock switches the canvas to the hand.
 */
export function wireDesign(root: HTMLElement): void {
  const id = root.id;
  wireWindow(root);
  const canvas = document.getElementById(`${id}-canvas`);
  const tree = document.getElementById(`${id}-tree`);
  // On a page that scrolls past it, leave the wheel with the page until the visitor enters the canvas.
  if (root.closest('[data-show]')) {
    canvas?.addEventListener(
      'wheel',
      (event) => {
        if (!event.ctrlKey && !event.metaKey && !(document.hasFocus() && canvas.matches(':focus-within'))) {
          event.stopImmediatePropagation();
        }
      },
      { capture: true, passive: true },
    );
  }
  const name = document.getElementById(`${id}-selection`);
  const exporter = root.querySelector<HTMLElement>('[data-export-selection]');
  const field = (key: string): HTMLInputElement | null =>
    document.getElementById(`${id}-${key}`) as HTMLInputElement | null;
  const objectOf = (layerId: string | undefined): HTMLElement | null =>
    layerId ? (canvas?.querySelector<HTMLElement>(`[data-id="${layerId}"]`) ?? null) : null;
  let current: HTMLElement | null = null;
  let syncing = false;

  const fill = (item: HTMLElement | null): void => {
    current = item;
    if (!item) return;
    const row = tree?.querySelector(`[data-layer="${item.dataset.id}"] > .cz-tree-row`);
    const layerName = row?.querySelector('.cz-tree-label')?.textContent;
    if (name && layerName) name.textContent = layerName;
    if (exporter && layerName) exporter.dataset.toast = `${layerName} exported`;
    // The head's icon is the layer's own.
    const kind = row?.querySelector(':scope > svg use')?.getAttribute('href');
    if (kind) name?.parentElement?.querySelector(':scope > svg use')?.setAttribute('href', kind);
    const values: Record<string, number> = {
      x: item.offsetLeft,
      y: item.offsetTop,
      w: item.offsetWidth,
      h: item.offsetHeight,
      r: Number.parseFloat(getComputedStyle(item).borderTopLeftRadius) || 0,
      o: Math.round(Number(getComputedStyle(item).opacity) * 100),
      size: Number.parseFloat(getComputedStyle(item).fontSize) || 0,
      line: Number.parseFloat(getComputedStyle(item).lineHeight) || 0,
    };
    for (const [key, value] of Object.entries(values)) {
      const input = field(key);
      if (input && document.activeElement !== input) {
        input.value = String(Math.round(value));
        input.dataset.value = input.value;
      }
    }
  };

  // The canvas's own events only: parts placed on it fire theirs under the same names.
  canvas?.addEventListener('cz:select', (event) => {
    if (event.target !== canvas) return;
    const items = (event as CustomEvent<{ items: HTMLElement[] }>).detail.items;
    fill(items[0] ?? null);
    if (syncing || !tree) return;
    for (const layer of tree.querySelectorAll<HTMLElement>('[role="treeitem"]')) {
      layer.setAttribute('aria-selected', String(items.some((item) => item.dataset.id === layer.dataset.layer)));
    }
  });
  for (const type of ['cz:move', 'cz:resize']) {
    canvas?.addEventListener(type, (event) => {
      if (event.target === canvas) fill(current);
    });
  }
  tree?.addEventListener('cz:select', (event) => {
    const items = (event as CustomEvent<{ items: HTMLElement[] }>).detail.items;
    syncing = true;
    canvas?.dispatchEvent(
      new CustomEvent('cz:select-items', {
        detail: items
          .map((layer) => objectOf(layer.dataset.layer))
          .filter((item): item is HTMLElement => item !== null),
      }),
    );
    syncing = false;
  });
  tree?.addEventListener('cz:change', (event) => {
    const { item, action, on } = (event as CustomEvent<{ item: HTMLElement; action: string; on: boolean }>).detail;
    objectOf(item.dataset.layer)?.toggleAttribute(`data-${action}`, on);
  });
  // The inspector changes the selection as its numbers move.
  const apply: Record<string, (item: HTMLElement, value: number) => void> = {
    x: (item, v) => (item.style.left = `${v}px`),
    y: (item, v) => (item.style.top = `${v}px`),
    w: (item, v) => (item.style.width = `${v}px`),
    h: (item, v) => (item.style.height = `${v}px`),
    r: (item, v) => (item.style.borderRadius = `${v}px`),
    o: (item, v) => (item.style.opacity = String(v / 100)),
    size: (item, v) => (item.style.fontSize = `${v}px`),
    line: (item, v) => (item.style.lineHeight = `${v}px`),
  };
  for (const [key, set] of Object.entries(apply)) {
    field(key)?.addEventListener('input', (event) => {
      const value = Number((event.target as HTMLInputElement).value);
      if (!current || !Number.isFinite(value)) return;
      set(current, value);
      canvas?.dispatchEvent(new CustomEvent('cz:select-items', { detail: [current] }));
    });
  }
  // The file menu's Zoom to fit asks the canvas, as the zoom menu's own row does.
  document.getElementById(`${id}-main`)?.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('[data-fit]'))
      canvas?.dispatchEvent(new CustomEvent('cz:zoom-to', { detail: 'fit' }));
  });
  document.getElementById(`${id}-fill`)?.addEventListener('cz:input', (event) => {
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    if (current) current.style.color = value;
  });
  // The letter a tool's tip names picks it, while the canvas has focus.
  const tools = document.getElementById(`${id}-tools`);
  canvas?.addEventListener('keydown', (event) => {
    if (event.target !== canvas || event.metaKey || event.ctrlKey || event.altKey) return;
    const letter = ` ${event.key.toUpperCase()}`;
    const tool = [...(tools?.querySelectorAll<HTMLElement>('[data-tip]') ?? [])].find(
      (button) => letter.length === 2 && button.dataset.tip?.endsWith(letter),
    );
    if (!tool) return;
    event.preventDefault();
    tool.click();
  });
  tools?.addEventListener('cz:change', (event) => {
    const { item } = (event as CustomEvent<{ item: HTMLElement }>).detail;
    if (canvas) canvas.dataset.tool = item.dataset.value ?? 'move';
  });
  // Start with the heading selected, as the inspector shows it.
  requestAnimationFrame(() => {
    const title = objectOf('title');
    if (title) canvas?.dispatchEvent(new CustomEvent('cz:select-items', { detail: [title] }));
  });
}
