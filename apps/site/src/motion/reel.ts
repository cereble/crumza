import { roll } from '../crumza/lib/motion/effects';
import { calm } from '../crumza/lib/motion/env';
import { Spring } from '../crumza/lib/motion/spring';

type Step = (part: HTMLElement, beat: number) => void;

const click = (element: Element | null | undefined): void => {
  if (element instanceof HTMLElement) element.click();
};

/** Picks the next radio of a group, round and round. */
const nextRadio = (part: HTMLElement): HTMLInputElement | undefined => {
  const inputs = [...part.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const at = inputs.findIndex((input) => input.checked);
  const next = inputs[(at + 1) % inputs.length];
  click(next);
  return next;
};

// The conversation the chat replays: who speaks, and what.
const CHAT: readonly (readonly ['me' | 'them', string])[] = [
  ['me', 'Use the rate from February for both.'],
  ['them', 'Done. Shall I send them at nine tomorrow?'],
  ['me', 'Yes, and copy Mira on each.'],
  ['them', 'Scheduled. Mira is copied on all fourteen.'],
];
const CODE = '246810';
const sliders = new WeakMap<HTMLInputElement, Spring>();

// What each part does on each beat, through the component's own controls.
/** Dispatches an event on a part, the way the page would. */
const send = (target: Element | null | undefined, type: string, detail?: unknown): void => {
  target?.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
};
const press = (target: Element | null | undefined, key: string): void => {
  target?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
};
// The spreadsheet's walk: down the amounts, then across the totals, over and over.
const WALK = ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
const AMOUNTS = [2310, 4120, 980, 3650, 1480, 5200];

const STEPS: Readonly<Record<string, readonly [number, Step]>> = {
  // The editor's tree opens and closes a folder, its rows arriving in turn.
  tree: [
    2600,
    (part, beat) => {
      const folders = [...part.querySelectorAll<HTMLElement>('[aria-expanded] > .cz-tree-row')];
      click(folders[2 + (Math.floor(beat / 2) % 2)]);
    },
  ],
  // The editor's tabs: the page-toned plate glides to the next one.
  tabs: [
    2200,
    (part) => {
      const tabs = [...part.querySelectorAll<HTMLElement>('.cz-doctab')];
      const at = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
      send(tabs[(at + 1) % tabs.length], 'cz:activate');
    },
  ],
  // The status bar's cursor position rolls as the caret moves.
  cursor: [1400, (part, beat) => (part.textContent = `Ln ${12 + ((beat * 7) % 23)}, Col ${4 + ((beat * 5) % 31)}`)],
  // The design tool's selection glides from object to object.
  canvas: [
    1700,
    (part, beat) => {
      const objects = [...part.querySelectorAll<HTMLElement>('.dz-frame[data-id="desk"] [data-cz-select]')];
      const next = objects[beat % objects.length];
      if (next) send(part, 'cz:select-items', [next]);
    },
  ],
  // The spreadsheet's active cell walks; now and then an amount changes and every total rolls.
  sheet: [
    950,
    (part, beat) => {
      if (beat % 6 === 5) {
        send(part, 'cz:cell-set', { ref: `E${3 + (beat % 4)}`, raw: String(AMOUNTS[beat % AMOUNTS.length]) });
        return;
      }
      press(part, WALK[beat % WALK.length] ?? 'ArrowDown');
    },
  ],
  // The document's find bar slides down, then steps from match to match.
  find: [
    1500,
    (part, beat) => {
      const field = part.querySelector<HTMLInputElement>('[data-find]');
      if (!field) return;
      if (part.hidden || beat === 0) {
        send(part, 'cz:find-open');
        field.value = 'invoice';
        field.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      press(field, 'Enter');
    },
  ],
  // The slide rail moves its plate to the next slide.
  slides: [
    2400,
    (part) => {
      const thumbs = [...part.querySelectorAll<HTMLElement>(':scope > [role="option"]')];
      const at = thumbs.findIndex((thumb) => thumb.getAttribute('aria-selected') === 'true');
      press(thumbs[at] ?? thumbs[0], at === thumbs.length - 1 ? 'Home' : 'ArrowDown');
    },
  ],
  // The website scrolls itself: the hero, the features, the plans, and back.
  scroll: [
    2800,
    (part, beat) => {
      const stops = [0, 560, part.scrollHeight - part.clientHeight, 560];
      part.scrollTo({ top: stops[beat % stops.length] ?? 0, behavior: 'smooth' });
    },
  ],
  // Harbor's sidebar folds away and comes back, its rows arriving in turn.
  fold: [
    3200,
    (part) => {
      const pane = part.querySelector<HTMLElement>(':scope > .cz-pane[data-collapsible]');
      if (pane) document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: pane.id } }));
    },
  ],
  segmented: [1500, (part) => nextRadio(part)],
  switches: [1300, (part, beat) => click(part.querySelectorAll('input')[beat % 2])],
  number: [900, (part, beat) => click(part.querySelector(`[data-step="${beat % 8 < 4 ? 'up' : 'down'}"]`))],
  chips: [1100, (part) => click(part.querySelectorAll('.cz-chip')[1])],
  progress: [
    1700,
    (part, beat) => {
      const bar = part.querySelector<HTMLElement>('.cz-progress');
      const value = [0.72, 0.3, 0.94, 0.55, 0.18][beat % 5] ?? 0.5;
      bar?.style.setProperty('--cz-value', String(value));
      bar?.setAttribute('aria-valuenow', String(Math.round(value * 100)));
    },
  ],
  count: [
    1400,
    (part, beat) => {
      const count = part.querySelector<HTMLElement>('.cz-count');
      if (!count) return;
      void roll(count, String((beat % 9) + 4));
      count.dataset.bump = '';
      window.setTimeout(() => delete count.dataset.bump, 90);
    },
  ],
  pagination: [
    1500,
    (part) => {
      const next = part.querySelector<HTMLButtonElement>('[data-step="next"]');
      if (next && !next.disabled) next.click();
      else click(part.querySelector('[data-page="1"]'));
    },
  ],
  // Monthly and yearly, with each price rolling to its new figure.
  pricing: [
    2600,
    (part) => {
      const picked = nextRadio(part)?.value ?? 'monthly';
      for (const price of part.querySelectorAll<HTMLElement>('[data-monthly]')) {
        void roll(price, `$${picked === 'yearly' ? price.dataset.yearly : price.dataset.monthly}`);
      }
    },
  ],
  // One message a beat: theirs after a moment of typing, mine written into the composer and sent.
  chat: [
    1500,
    (part, beat) => {
      const screen = part.closest<HTMLElement>('.ai') ?? part;
      const field = screen.querySelector<HTMLTextAreaElement>('.cz-composer textarea');
      const send = screen.querySelector<HTMLButtonElement>('.cz-composer .cz-button');
      const at = beat % (CHAT.length * 2 + 2);
      if (at >= CHAT.length * 2) {
        if (at === CHAT.length * 2 + 1) for (const extra of part.querySelectorAll('[data-added]')) extra.remove();
        return;
      }
      const line = CHAT[Math.floor(at / 2)];
      if (!line) return;
      const [from, text] = line;
      const first = at % 2 === 0;
      if (from === 'them') {
        if (first) {
          const typing = document.createElement('div');
          typing.className = 'cz-typing';
          typing.dataset.added = '';
          typing.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
          part.append(typing);
        } else {
          part.querySelector('.cz-typing')?.remove();
          part.append(message(from, text));
        }
      } else if (first && field) {
        field.value = text;
        if (send) send.disabled = false;
      } else {
        if (field) field.value = '';
        if (send) send.disabled = true;
        part.append(message(from, text));
      }
      part.scrollTop = part.scrollHeight;
    },
  ],
  // The inbox filter: all, unread, flagged.
  inbox: [
    2000,
    (part) => {
      part.dataset.filter = nextRadio(part)?.value ?? 'all';
    },
  ],
  // A switch, then the slider gliding to a new value, then the other switch.
  settings: [
    1500,
    (part, beat) => {
      const switches = part.querySelectorAll<HTMLInputElement>('.cz-switch input');
      if (beat % 3 === 0) click(switches[0]);
      if (beat % 3 === 2) click(switches[1]);
      if (beat % 3 !== 1) return;
      const range = part.querySelector<HTMLInputElement>('.cz-slider');
      if (!range) return;
      let spring = sliders.get(range);
      if (!spring) {
        spring = new Spring(Number(range.value), {
          config: { stiffness: 120, damping: 18 },
          precision: 0.2,
          onUpdate: (value) => {
            range.value = String(Math.round(value));
            range.dispatchEvent(new Event('input', { bubbles: true }));
          },
        });
        sliders.set(range, spring);
      }
      spring.to([30, 90, 15, 60][Math.floor(beat / 3) % 4] ?? 30);
    },
  ],
  // Ticks off the next task; once all are done, clears the late ones and starts again.
  tasks: [
    1100,
    (part) => {
      const boxes = [...part.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
      const next = boxes.find((box) => !box.checked);
      if (next) click(next);
      else for (const box of boxes.slice(3)) click(box);
      const done = boxes.filter((box) => box.checked).length;
      const bar = part.querySelector<HTMLElement>('.cz-progress');
      bar?.style.setProperty('--cz-value', String(done / boxes.length));
      bar?.setAttribute('aria-valuenow', String(Math.round((done / boxes.length) * 100)));
      const label = part.querySelector<HTMLElement>('[data-tasks-done]');
      if (label) void roll(label, String(done));
    },
  ],
  // A one-time code typed in, a digit a beat, then accepted and cleared.
  code: [
    420,
    (part, beat) => {
      const input = part.querySelector<HTMLInputElement>('input');
      if (!input) return;
      const at = beat % (CODE.length + 5);
      if (at <= CODE.length) input.value = CODE.slice(0, at);
      if (at === CODE.length) part.dataset.state = 'done';
      if (at === CODE.length + 4) {
        delete part.dataset.state;
        input.value = '';
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
  ],
};

function message(from: string, text: string): HTMLElement {
  const element = document.createElement('div');
  element.className = 'cz-message';
  element.dataset.from = from;
  element.dataset.added = '';
  element.textContent = text;
  return element;
}

/**
 * The life of the board: each part with a `data-loop` plays its component by itself, through its real controls, on
 * its own beat, and rests while the board is off screen.
 */
export function reel(): void {
  const root = document.querySelector<HTMLElement>('[data-board]');
  if (!root || calm()) return;
  let seen = false;
  new IntersectionObserver((entries) => (seen = entries.some((entry) => entry.isIntersecting)), {
    threshold: 0.01,
  }).observe(root);
  root.querySelectorAll<HTMLElement>('[data-loop]').forEach((part, i) => {
    const step = STEPS[part.dataset.loop ?? ''];
    if (!step) return;
    const [every, play] = step;
    let beat = 0;
    // Parts start a little apart, so the board never moves in lockstep.
    window.setTimeout(() => {
      window.setInterval(() => {
        if (!seen || document.hidden) return;
        play(part, beat++);
      }, every);
    }, i * 230);
  });
}
