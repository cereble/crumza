import { icon } from '../blocks/kit.ts';
import { titlebar, tool } from './chrome.ts';

/**
 * A slide editor: a rail of slides you reorder by dragging, the chosen slide on a stage, and an inspector for its
 * layout, background and transition. Moving between slides morphs what they share.
 */

interface Slide {
  readonly title: string;
  readonly body: string;
  readonly tone: string;
}

const SLIDES: readonly Slide[] = [
  { title: 'Q1 review', body: '<p class="sl-sub">Harbor · January to March</p>', tone: 'ink' },
  {
    title: 'Revenue up 32%',
    body: '<div class="sl-bars"><span style="--h: 38%"></span><span style="--h: 52%"></span><span style="--h: 61%"></span><span style="--h: 88%"></span></div><p class="sl-note">Monthly revenue, in thousands</p>',
    tone: 'paper',
  },
  {
    title: 'What shipped',
    body: '<ul class="sl-list"><li>Reminders in your own voice</li><li>Card and bank payments</li><li>The week ahead on one screen</li></ul>',
    tone: 'paper',
  },
  {
    title: '1,240 studios',
    body: '<p class="sl-sub">up from 860 at the start of the quarter</p>',
    tone: 'brand',
  },
  {
    title: 'Next quarter',
    body: '<ul class="sl-list"><li>Teams and shared clients</li><li>Payment plans</li><li>The desktop app</li></ul>',
    tone: 'paper',
  },
  { title: 'Thank you', body: '<p class="sl-sub">Questions, then lunch</p>', tone: 'ink' },
];

const slide = (s: Slide, i: number): string =>
  `<div class="sl-slide" data-tone="${s.tone}" data-index="${i}"><h2 class="sl-title">${s.title}</h2>${s.body}</div>`;

/** The slide editor's window. */
export const slidesApp = (id = 'slides'): string => `
<div class="app app-slides" data-app="slides" id="${id}">
  ${titlebar({
    start: `<button type="button" class="cz-button" data-variant="ghost" data-size="sm">${icon('i-slides')}<span>Harbor decks</span></button>`,
    title: 'Q1 review',
    state: 'Saved',
    end: `<button type="button" class="cz-button" data-variant="soft" data-size="sm">Share</button><button type="button" class="cz-button" data-size="sm">${icon('i-present')}<span>Present</span></button>`,
  })}
  <div class="sl-tools">
    <div class="cz-toolbar" role="toolbar" aria-label="Insert" data-tips>
      <button type="button" class="cz-button" data-variant="ghost" data-size="sm">${icon('i-plus')}<span>New slide</span></button>
      <hr class="cz-toolbar-sep" aria-orientation="vertical">
      ${tool('i-type', 'Text box')}${tool('i-shapes', 'Shapes')}${tool('i-image', 'Image')}${tool('i-chart', 'Chart')}${tool('i-table', 'Table')}
      <hr class="cz-toolbar-sep" aria-orientation="vertical">
      ${tool('i-palette', 'Theme')}${tool('i-layers', 'Arrange')}
    </div>
  </div>
  <div class="cz-split app-body" data-persist="${id}-panes">
    <section class="cz-pane sl-rail-pane" id="${id}-rail" data-size="208" data-min="160" data-max="300" data-collapsible aria-label="Slides">
      <div class="cz-sortable sl-rail" role="listbox" aria-label="Slides" id="${id}-list" data-loop="slides">
        ${SLIDES.map((s, i) => `<div class="sl-thumb" role="option" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}" aria-label="Slide ${i + 1}, ${s.title}"><span class="sl-number">${i + 1}</span><div class="sl-mini">${slide(s, i)}</div></div>`).join('\n        ')}
      </div>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the slides">
    <section class="cz-pane sl-stage" aria-label="Slide">
      <div class="sl-frame" id="${id}-stage">${slide(SLIDES[1] as Slide, 1)}</div>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the inspector">
    <section class="cz-pane" id="${id}-inspector" data-size="248" data-min="220" data-max="340" data-collapsible aria-label="Inspector">
      <aside class="cz-inspector" aria-label="Slide">
        <div class="cz-inspector-head">${icon('i-slides')}<span id="${id}-name">Slide 2</span></div>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Layout</summary>
          <div class="cz-inspector-body">
            <div class="cz-segmented" role="radiogroup" aria-label="Layout">
              <label><input type="radio" name="${id}-layout" value="title"><span>Title</span></label>
              <label><input type="radio" name="${id}-layout" value="content" checked><span>Content</span></label>
              <label><input type="radio" name="${id}-layout" value="split"><span>Split</span></label>
            </div>
          </div>
        </details>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Transition</summary>
          <div class="cz-inspector-body">
            <div class="cz-segmented" role="radiogroup" aria-label="Transition">
              <label><input type="radio" name="${id}-move" value="none"><span>None</span></label>
              <label><input type="radio" name="${id}-move" value="fade"><span>Fade</span></label>
              <label><input type="radio" name="${id}-move" value="morph" checked><span>Morph</span></label>
            </div>
          </div>
        </details>
        <details class="cz-inspector-section" open>
          <summary class="cz-inspector-heading">Notes</summary>
          <div class="cz-inspector-body">
            <p class="sl-notes">Open with the 32%. Pause on March: that was the week reminders shipped.</p>
          </div>
        </details>
      </aside>
    </section>
  </div>
  <footer class="cz-statusbar">
    <div class="cz-statusbar-start"><span class="cz-status-item" data-roll id="${id}-count">Slide 2 of 6</span></div>
    <div class="cz-statusbar-end"><button type="button" class="cz-status-item">Notes</button><button type="button" class="cz-status-item">80%</button></div>
  </footer>
</div>`;

/** Plays the slide editor: the rail chooses the slide on the stage, which morphs into it, and reordering renumbers. */
export function wireSlides(root: HTMLElement, options: { morph?: boolean } = {}): void {
  const id = root.id;
  const list = document.getElementById(`${id}-list`);
  const stage = document.getElementById(`${id}-stage`);
  const counter = document.getElementById(`${id}-count`);
  const name = document.getElementById(`${id}-name`);
  const renumber = (): void => {
    const thumbs = [...(list?.querySelectorAll<HTMLElement>('.sl-thumb') ?? [])];
    thumbs.forEach((thumb, i) => {
      const number = thumb.querySelector('.sl-number');
      if (number) number.textContent = String(i + 1);
    });
    const chosen = thumbs.findIndex((thumb) => thumb.getAttribute('aria-selected') === 'true');
    if (counter) counter.textContent = `Slide ${chosen + 1} of ${thumbs.length}`;
    if (name) name.textContent = `Slide ${chosen + 1}`;
  };
  const show = (thumb: HTMLElement): void => {
    const next = thumb.querySelector('.sl-slide')?.cloneNode(true) as HTMLElement | undefined;
    const current = stage?.querySelector<HTMLElement>('.sl-slide');
    if (!stage || !next || next.dataset.index === current?.dataset.index) {
      renumber();
      return;
    }
    const morph =
      (root.querySelector<HTMLInputElement>(`input[name="${id}-move"]:checked`)?.value ?? 'morph') === 'morph';
    const swap = (): void => {
      stage.replaceChildren(next);
      renumber();
    };
    // Morph: the browser carries the title and what the slides share from one to the next.
    const transition = (document as Document & { startViewTransition?: (update: () => void) => unknown })
      .startViewTransition;
    if (morph && options.morph !== false && transition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition.call(document, swap);
      return;
    }
    swap();
    next.animate(
      [
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1 },
      ],
      { duration: 260, easing: 'ease-out' },
    );
  };
  list?.addEventListener('cz:select', (event) => show((event as CustomEvent<{ item: HTMLElement }>).detail.item));
  list?.addEventListener('cz:reorder', renumber);
  renumber();
}
