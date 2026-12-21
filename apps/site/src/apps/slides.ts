import { icon, mark } from '../blocks/kit.ts';
import { titlebar, toasts } from './chrome.ts';

/**
 * A slide editor: a rail of slides you reorder by dragging, the chosen slide on a stage, and an inspector for its
 * layout, background and transition. Moving between slides morphs what they share.
 */

interface Slide {
  readonly title: string;
  readonly body: string;
  readonly tone: string;
  readonly note: string;
}

const SLIDES: readonly Slide[] = [
  {
    title: 'Q1 review',
    note: 'Introduce the quarter and the studio teams behind the work.',
    body: '<p class="sl-sub">January to March</p>',
    tone: 'ink',
  },
  {
    title: 'Revenue up 32%',
    note: 'Open with the 32%. March was the week reminders shipped.',
    body: '<div class="sl-bars"><span style="--h: 38%"></span><span style="--h: 52%"></span><span style="--h: 61%"></span><span style="--h: 88%"></span></div><p class="sl-note">Revenue in thousands</p>',
    tone: 'paper',
  },
  {
    title: 'What shipped',
    note: 'Walk through the changes the team shipped this quarter.',
    body: '<ul class="sl-list"><li>Reminders in your own voice</li><li>Card and bank payments</li><li>The week ahead on one screen</li></ul>',
    tone: 'paper',
  },
  {
    title: '1,240 studios',
    note: 'We welcomed 380 new studios this quarter.',
    body: '<p class="sl-sub">Up from 860 in January</p>',
    tone: 'brand',
  },
  {
    title: 'Next quarter',
    note: 'Introduce our priorities for the next three months.',
    body: '<ul class="sl-list"><li>Teams and shared clients</li><li>Automatic reminders</li><li>The desktop app</li></ul>',
    tone: 'paper',
  },
  {
    title: 'Thank you',
    note: 'Leave time for questions.',
    body: '<p class="sl-sub">Questions and discussion</p>',
    tone: 'ink',
  },
];

const slide = (s: Slide, i: number, art: string): string => {
  const image = ['tide', '', 'ridge', 'silk', 'tide', 'ridge'][i];
  return `<div class="sl-slide" data-tone="${s.tone}" data-index="${i}">
    <span class="sl-stamp">${mark()}Harbor</span>
    ${image ? `<img class="sl-art" alt="" draggable="false" src="${art}${image}.svg">` : ''}
    <h2 class="sl-title">${s.title}</h2>${s.body}
  </div>`;
};

/** The slide editor's window. */
export function slidesApp(id = 'slides', initial = 1, art = '/art/'): string {
  const chosen = SLIDES[initial] ?? SLIDES[0];
  if (!chosen) return '';
  return `
<div class="app app-slides" data-app="slides" id="${id}">
  ${titlebar({
    start: `<span class="app-product">${icon('i-slides')} Harbor decks</span>`,
    title: 'Q1 review',
    end: `<button type="button" class="cz-button" command="show-modal" commandfor="${id}-show" data-present>${icon('i-present')}<span>Present</span></button>`,
  })}
  <div class="sl-tools">
    <label>${icon('i-type')}<input class="cz-input" data-title aria-label="Slide title" maxlength="32" value="${chosen.title}"></label>
    <div class="cz-toolbar" role="toolbar" aria-label="Slide background" data-tips>
      <div class="cz-toolbar-group" role="group" aria-label="Colour" data-single>
        ${['paper', 'ink', 'brand'].map((tone) => `<button type="button" class="cz-button" data-icon data-variant="ghost" data-slide-tone="${tone}" aria-pressed="${tone === chosen.tone}" aria-label="${tone} background" data-tip="${tone[0]?.toUpperCase()}${tone.slice(1)}"></button>`).join('')}
      </div>
    </div>
  </div>
  <div class="cz-split app-body" data-persist="${id}-panes">
    <section class="cz-pane sl-rail-pane" id="${id}-rail" data-size="208" data-min="160" data-max="300" data-collapsible aria-label="Slides">
      <div class="cz-sortable sl-rail" role="listbox" aria-label="Slides" id="${id}-list" data-loop="slides" data-label-moved="{name}, moved to {position} of {total}">
        ${SLIDES.map((s, i) => `<div class="sl-thumb" role="option" aria-selected="${i === initial}" tabindex="${i === initial ? 0 : -1}" aria-label="Slide ${i + 1}, ${s.title}"><span class="sl-number">${i + 1}</span><div class="sl-mini">${slide(s, i, art)}</div></div>`).join('\n        ')}
      </div>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the slides">
    <section class="cz-pane sl-stage" aria-label="Slide">
      <div class="sl-frame" id="${id}-stage">${slide(chosen, initial, art)}</div>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the inspector">
    <section class="cz-pane" id="${id}-inspector" data-size="248" data-min="220" data-max="340" data-collapsible aria-label="Inspector">
      <aside class="cz-inspector" aria-label="Slide">
        <div class="cz-inspector-head">${icon('i-slides')}<span id="${id}-name">Slide ${initial + 1}</span></div>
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
            <p class="sl-notes">${chosen.note}</p>
          </div>
        </details>
      </aside>
    </section>
  </div>
  <footer class="cz-statusbar">
    <div class="cz-statusbar-start"><span class="cz-status-item" data-roll id="${id}-count">Slide ${initial + 1} of 6</span></div>
    <div class="cz-statusbar-end"><span class="cz-status-item">16∶9</span><span class="cz-status-item" data-size-label></span></div>
  </footer>
  ${toasts}
  <dialog class="cz-dialog sl-presenter" id="${id}-show" aria-label="Presentation">
    <div class="sl-frame" data-presentation></div>
    <div class="sl-controls">
      <button type="button" class="cz-button" data-variant="soft" data-icon aria-label="Previous slide" data-prev-slide>${icon('i-chevron-left')}</button>
      <output aria-live="polite"></output>
      <button type="button" class="cz-button" data-variant="soft" data-icon aria-label="Next slide" data-next-slide>${icon('i-chevron-right')}</button>
      <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" command="close" commandfor="${id}-show">Done</button>
    </div>
  </dialog>
</div>`;
}

/** Plays the slide editor: the rail chooses the slide on the stage, which morphs into it, and reordering renumbers. */
export function wireSlides(root: HTMLElement, options: { instant?: () => boolean } = {}): void {
  const id = root.id;
  const list = document.getElementById(`${id}-list`);
  const stage = document.getElementById(`${id}-stage`);
  // The rail lies along the bottom when the window is narrow, as its layout does: the window's width, not the screen's.
  const orient = () => {
    if (!list) return;
    const orientation = root.clientWidth < 800 ? 'horizontal' : 'vertical';
    if (list.dataset.orientation === orientation) return;
    list.dataset.orientation = orientation;
    list.setAttribute('aria-orientation', orientation);
  };
  orient();
  new ResizeObserver(orient).observe(root);
  const counter = document.getElementById(`${id}-count`);
  const name = document.getElementById(`${id}-name`);
  const input = root.querySelector<HTMLInputElement>('[data-title]');
  const colours = [...root.querySelectorAll<HTMLButtonElement>('[data-slide-tone]')];
  const active = () => list?.querySelector<HTMLElement>('.sl-thumb[aria-selected=true]');
  const percent = root.querySelector('[data-size-label]');
  if (stage && percent)
    new ResizeObserver(() => {
      percent.textContent = `${Math.round(stage.clientWidth / 9.6)}%`;
    }).observe(stage);
  const renumber = (): void => {
    const thumbs = [...(list?.querySelectorAll<HTMLElement>('.sl-thumb') ?? [])];
    thumbs.forEach((thumb, i) => {
      const number = thumb.querySelector('.sl-number');
      if (number) number.textContent = String(i + 1);
      thumb.setAttribute('aria-label', `Slide ${i + 1}, ${thumb.querySelector('.sl-title')?.textContent}`);
    });
    const chosen = thumbs.findIndex((thumb) => thumb.getAttribute('aria-selected') === 'true');
    if (counter) counter.textContent = `Slide ${chosen + 1} of ${thumbs.length}`;
    if (name) name.textContent = `Slide ${chosen + 1}`;
    if (input && document.activeElement !== input)
      input.value = thumbs[chosen]?.querySelector('.sl-title')?.textContent ?? '';
    const tone = thumbs[chosen]?.querySelector<HTMLElement>('.sl-slide')?.dataset.tone;
    const colour = colours.find((button) => button.dataset.slideTone === tone);
    if (colour?.getAttribute('aria-pressed') === 'false') colour.click();
  };
  input?.addEventListener('input', () => {
    const value = input.value.trim() || 'Untitled';
    for (const host of [active(), stage]) {
      const title = host?.querySelector('.sl-title');
      title?.replaceChildren(value);
      title?.toggleAttribute('data-long', value.length > 18);
    }
    renumber();
  });
  for (const button of colours)
    button.addEventListener('click', () => {
      for (const host of [active(), stage]) {
        const slide = host?.querySelector<HTMLElement>('.sl-slide');
        if (slide) slide.dataset.tone = button.dataset.slideTone ?? 'paper';
      }
    });
  const still = () =>
    root.querySelector<HTMLInputElement>(`input[name="${id}-move"]:checked`)?.value === 'none' ||
    options.instant?.() ||
    !!root.closest('[data-motion="reduce"]') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Scale belongs to the artboard. Animating it would temporarily replace the scale
  // that fits 960 by 540 into this viewport. Only the paper and the illustration enter.
  const display = (frame: HTMLElement, next: HTMLElement, animate = true) => {
    const instant = still() || !animate;
    const mode = root.querySelector<HTMLInputElement>(`input[name="${id}-move"]:checked`)?.value;
    frame.toggleAttribute('data-still', instant);
    frame.dataset.transition = instant ? 'none' : (mode ?? 'morph');
    frame.replaceChildren(next);
  };
  const show = (thumb: HTMLElement): void => {
    const next = thumb.querySelector('.sl-slide')?.cloneNode(true) as HTMLElement | undefined;
    if (stage && next && next.dataset.index !== stage.querySelector<HTMLElement>('.sl-slide')?.dataset.index) {
      display(stage, next);
      const notes = root.querySelector('.sl-notes');
      if (notes) notes.textContent = SLIDES[Number(next.dataset.index)]?.note ?? '';
    }
    renumber();
  };
  root.addEventListener('change', (event) => {
    const choice = event.target;
    if (!(choice instanceof HTMLInputElement) || choice.name !== `${id}-layout` || !stage) return;
    stage.dataset.layout = choice.value;
  });
  list?.addEventListener('cz:select', (event) => show((event as CustomEvent<{ item: HTMLElement }>).detail.item));
  list?.addEventListener('cz:reorder', renumber);
  renumber();

  // Present the current deck in its actual order. Browsing leaves the editing selection alone.
  const dialog = root.querySelector<HTMLDialogElement>('.sl-presenter');
  const screen = dialog?.querySelector<HTMLElement>('[data-presentation]');
  const previous = dialog?.querySelector<HTMLButtonElement>('[data-prev-slide]');
  const next = dialog?.querySelector<HTMLButtonElement>('[data-next-slide]');
  if (!list || !dialog || !screen || !previous || !next) return;
  let index = 0;
  const present = (at: number, animate = true) => {
    const slides = list.querySelectorAll('.sl-thumb .sl-slide');
    const slide = slides[at];
    if (!slide) return;
    index = at;
    display(screen, slide.cloneNode(true) as HTMLElement, animate);
    screen.dataset.layout = stage?.dataset.layout ?? 'content';
    dialog.querySelector('output')?.replaceChildren(`${index + 1} / ${slides.length}`);
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  };
  root.querySelector('[data-present]')?.addEventListener('click', () => {
    const selected = active();
    if (selected) present([...list.querySelectorAll('.sl-thumb')].indexOf(selected), false);
  });
  previous.addEventListener('click', () => present(index - 1));
  next.addEventListener('click', () => present(index + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      present(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
}
