import { calm } from '../crumza/lib/motion/env';

type Step = (part: HTMLElement, beat: number) => void;

// The conversation the chat replays: who speaks, and what.
const CHAT: readonly (readonly ['me' | 'them', string])[] = [
  ['me', 'Use the rate from February for both.'],
  ['them', 'Done. Shall I send them at nine tomorrow?'],
  ['me', 'Yes, and copy Mira on each.'],
  ['them', 'Scheduled. Mira is copied on all fourteen.'],
];
const CODE = '246810';

const STEPS: Readonly<Record<string, readonly [number, Step]>> = {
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
          // A preview that replays on a loop: its dots are for the eye, so they say nothing to a screen reader.
          typing.setAttribute('aria-hidden', 'true');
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

// Only the visible preview plays. An offscreen app owns no timers and retains its place.
export function reel(): void {
  const screens = document.querySelectorAll<HTMLElement>('.tour-pair [data-loop]');
  for (const part of screens) {
    const pair = STEPS[part.dataset.loop ?? ''];
    if (!pair) continue;
    const [every, play] = pair;
    let beat = 0;
    let timer: number | undefined;
    let visible = false;
    const sync = () => {
      const playing = visible && !document.hidden && !calm(part);
      if (playing && timer === undefined) timer = window.setInterval(() => play(part, beat++), every);
      if (!playing && timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    };
    new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    }).observe(part);
    new MutationObserver(sync).observe(document.documentElement, { attributeFilter: ['data-motion'] });
    document.addEventListener('visibilitychange', sync);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', sync);
  }
}
