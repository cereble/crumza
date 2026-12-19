import { animate, byKeyboard, calm, EASE_OUT, SPRING, springEasing } from '../crumza/lib/motion';

/** How long one key takes, in milliseconds: 35 to 75, unevenly, quick more often than slow, as a person types. */
const key = (): number => 35 + Math.round(Math.random() ** 1.4 * 40);
/** The pause before a command is typed, before an answer, and after the last key before Enter. */
const THINK = 480;
const ANSWER = 640;
const ENTER = 300;
/** Between two files springing into the tree, and after the last one before the line that reports them. */
const STAGGER = 70;
const REPORT = 140;
/** How long a new file keeps the brand's colour before it settles to ink. */
const FRESH = 900;

interface Typing {
  readonly typed: HTMLElement;
  readonly rest: HTMLElement;
  readonly text: string;
}

/**
 * The source chapter's stage: a terminal beside a project. The script of the chosen tab plays once the stage comes into
 * view: commands are typed key by key, their output arrives line by line, and the files they write spring into the
 * kit's tree, tinted in the brand for a moment. Replay and a change of tab play a script again, except that a tab
 * chosen by key shows its end at once, as keyboard changes land. Its clock runs only while the stage is on screen, and
 * with reduced motion every script shows its end at once.
 */
export function sourceStage(): void {
  const stage = document.querySelector<HTMLElement>('[data-source-stage]');
  const list = stage?.querySelector<HTMLElement>('[role="tablist"]');
  const tree = stage?.querySelector<HTMLElement>('[role="tree"]');
  const replay = stage?.querySelector<HTMLButtonElement>('[data-source-replay]');
  if (!stage || !list || !tree || !replay) return;
  const panels = [...stage.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const linesOf = (panel: HTMLElement): HTMLElement[] => [...panel.querySelectorAll<HTMLElement>('.source-line')];
  const active = (): HTMLElement | undefined => panels.find((panel) => !panel.hidden);
  const dir = (): number => (getComputedStyle(stage).direction === 'rtl' ? -1 : 1);

  // A typed piece holds its words twice over: what is typed so far, and the rest, laid out but unseen, so the line
  // wraps as it will at the end and nothing moves while it is typed. A copy button still copies the whole command.
  const typing = new Map<HTMLElement, Typing>();
  for (const line of panels.flatMap(linesOf)) {
    const target = line.querySelector<HTMLElement>('.cz-copy code, [data-type]');
    if (!target) continue;
    const text = target.textContent ?? '';
    const typed = document.createElement('span');
    const rest = document.createElement('span');
    typed.textContent = text;
    rest.className = 'source-rest';
    target.replaceChildren(typed, rest);
    typing.set(line, { typed, rest, text });
  }
  const typeTo = ({ typed, rest, text }: Typing, count: number): void => {
    typed.textContent = text.slice(0, count);
    rest.textContent = text.slice(count);
  };
  // The terminal stands at the height of its longer script, so a change of tab never moves the page. Lines still to
  // come hold their room, so it is measured once for each width.
  const screen = stage.querySelector<HTMLElement>('.source-panels');
  let width = 0;
  const fit = (): void => {
    if (!screen || screen.clientWidth === width) return;
    width = screen.clientWidth;
    screen.style.removeProperty('min-block-size');
    let tallest = 0;
    for (const panel of panels) {
      const hidden = panel.hidden;
      panel.hidden = false;
      tallest = Math.max(tallest, panel.offsetHeight);
      panel.hidden = hidden;
    }
    screen.style.minBlockSize = `${tallest}px`;
  };
  fit();
  if (screen) new ResizeObserver(fit).observe(screen);

  const caret = stage.querySelector<HTMLElement>('.source-caret') ?? document.createElement('span');
  caret.className = 'source-caret';
  caret.setAttribute('aria-hidden', 'true');

  // The tree is the kit's own. Its items leave and come back in their places: each remembers its list, and each list
  // the order of its items. Rows inside a closed folder travel with their folder.
  const items = [...tree.querySelectorAll<HTMLElement>('[role="treeitem"]')];
  const home = new Map<HTMLElement, HTMLElement>();
  const order = new Map<HTMLElement, HTMLElement[]>();
  for (const item of items) {
    const parent = item.parentElement;
    if (!parent) continue;
    home.set(item, parent);
    order.set(parent, [...(order.get(parent) ?? []), item]);
  }
  const placeItem = (item: HTMLElement): void => {
    const parent = home.get(item);
    const siblings = parent ? (order.get(parent) ?? []) : [];
    const next = siblings.slice(siblings.indexOf(item) + 1).find((other) => other.parentElement === parent);
    if (next) next.before(item);
    else parent?.append(item);
  };
  /** Whether an item's row shows once it is in the tree: no folder above it is closed. */
  const shown = (item: HTMLElement): boolean => {
    for (let up = home.get(item)?.closest<HTMLElement>('[role="treeitem"]'); up; ) {
      if (up.getAttribute('aria-expanded') !== 'true') return false;
      up = home.get(up)?.closest<HTMLElement>('[role="treeitem"]');
    }
    return true;
  };
  /** One row of the tree takes the Tab key, as the tree itself keeps it, also while items come and go. */
  const roving = (): void => {
    const present = items.filter((item) => tree.contains(item));
    const zeros = present.filter((item) => item.tabIndex === 0);
    if (zeros.length === 1) return;
    for (const item of zeros) item.tabIndex = -1;
    const first = present.find(shown);
    if (first) first.tabIndex = 0;
  };

  const motions = new Set<Animation>();
  const timers: number[] = [];
  const own = (motion: Animation, done?: () => void): void => {
    motions.add(motion);
    const forget = (): void => {
      motions.delete(motion);
      done?.();
    };
    motion.finished.then(forget, forget);
  };
  /**
   * A file the command wrote. Its row opens on a spring, so the rows below make room as it grows and nothing ever
   * overlaps; its name springs in from the start side, in the brand's colour for a moment.
   */
  const arrive = (item: HTMLElement): void => {
    placeItem(item);
    roving();
    const row = item.querySelector<HTMLElement>(':scope > .cz-tree-row');
    if (!row) return;
    item.dataset.fresh = '';
    timers.push(window.setTimeout(() => delete item.dataset.fresh, FRESH));
    row.style.overflow = 'clip';
    own(row.animate({ height: ['0px', `${row.offsetHeight}px`] }, springEasing(SPRING.smooth)), () =>
      row.style.removeProperty('overflow'),
    );
    own(row.animate({ opacity: [0, 1] }, { duration: 260, easing: EASE_OUT }));
    own(row.animate({ translate: [`${-12 * dir()}px 0`, '0 0'] }, springEasing(SPRING.lively)));
  };

  /** Every file in its place and at rest. */
  const settleTree = (): void => {
    for (const timer of timers.splice(0)) window.clearTimeout(timer);
    for (const motion of motions) motion.cancel();
    for (const item of items) {
      delete item.dataset.fresh;
      if (item.parentElement !== home.get(item)) placeItem(item);
    }
    roving();
  };
  /** The files a script starts without, by the run that writes them; the rest of the project is there already. */
  let absent: HTMLElement[] = [];
  const startTree = (panel: HTMLElement): void => {
    settleTree();
    const has = new Set((panel.dataset.has ?? '').split(' '));
    absent = items.filter((item) => shown(item) && !has.has(item.dataset.written ?? ''));
    for (const item of [...absent].reverse()) item.remove();
    roving();
  };

  const finishPanel = (panel: HTMLElement): void => {
    for (const line of linesOf(panel)) {
      delete line.dataset.pending;
      delete line.dataset.typing;
      const typed = typing.get(line);
      if (typed) typeTo(typed, typed.text.length);
    }
    const prompt = panel.querySelector<HTMLElement>('.source-line[data-kind="prompt"]');
    if (prompt) prompt.append(caret);
    else if (panel.contains(caret)) caret.remove();
  };
  const startPanel = (panel: HTMLElement): void => {
    caret.remove();
    for (const line of linesOf(panel)) {
      line.dataset.pending = '';
      const typed = typing.get(line);
      if (!typed) continue;
      typeTo(typed, 0);
      if (line.dataset.kind === 'cmd') line.dataset.typing = '';
    }
  };

  // The clock: one wait at a time, counted only while the stage is on screen and the page is in front.
  let run = 0;
  let seen = false;
  let timer = 0;
  let left = 0;
  let since = 0;
  let resolve: ((ok: boolean) => void) | null = null;
  const tick = (): void => {
    since = performance.now();
    timer = window.setTimeout(() => {
      timer = 0;
      const done = resolve;
      resolve = null;
      done?.(true);
    }, left);
  };
  const pause = (): void => {
    if (!timer) return;
    window.clearTimeout(timer);
    timer = 0;
    left = Math.max(0, left - (performance.now() - since));
  };
  const resume = (): void => {
    if (resolve && !timer) tick();
  };
  const cancel = (): void => {
    window.clearTimeout(timer);
    timer = 0;
    const done = resolve;
    resolve = null;
    done?.(false);
  };
  /** Waits `ms` of time on screen. False when another run has taken over, or motion was turned off meanwhile. */
  const step = async (ms: number, token: number): Promise<boolean> => {
    const ok = await new Promise<boolean>((done) => {
      resolve = done;
      left = ms;
      if (seen) tick();
    });
    if (!ok || token !== run) return false;
    if (!calm(stage)) return true;
    const panel = active();
    if (panel) finishPanel(panel);
    settleTree();
    return false;
  };

  const cascade = async (written: string, token: number): Promise<boolean> => {
    for (const item of absent.filter((each) => each.dataset.written === written)) {
      arrive(item);
      if (!(await step(STAGGER, token))) return false;
    }
    return step(REPORT, token);
  };
  const perform = async (panel: HTMLElement, token: number): Promise<void> => {
    for (const line of linesOf(panel)) {
      if (!(await step(Number(line.dataset.wait) || 0, token))) return;
      if (line.dataset.writes && !(await cascade(line.dataset.writes, token))) return;
      delete line.dataset.pending;
      if (line.dataset.kind === 'prompt') line.append(caret);
      const typed = typing.get(line);
      if (!typed) continue;
      typed.typed.after(caret);
      if (!(await step(line.dataset.kind === 'ask' ? ANSWER : THINK, token))) return;
      for (let count = 1; count <= typed.text.length; count++) {
        if (!(await step(key(), token))) return;
        typeTo(typed, count);
      }
      if (!(await step(ENTER, token))) return;
      caret.remove();
      delete line.dataset.typing;
    }
  };

  let played = false;
  /** Plays a script from its start, or shows its end at once: with reduced motion, or for a tab chosen by key. */
  const play = (panel: HTMLElement, instant = false): void => {
    played = true;
    run += 1;
    cancel();
    for (const other of panels) if (other !== panel) finishPanel(other);
    if (instant || calm(stage)) {
      finishPanel(panel);
      settleTree();
      return;
    }
    startPanel(panel);
    startTree(panel);
    void perform(panel, run);
  };

  list.addEventListener('cz:change', (event) => {
    const tab = (event as CustomEvent<{ tab?: HTMLElement }>).detail?.tab;
    const panel = tab ? document.getElementById(tab.getAttribute('aria-controls') ?? '') : null;
    if (panel) play(panel, byKeyboard());
  });
  replay.addEventListener('click', () => {
    const glyph = replay.querySelector('svg');
    if (glyph) void animate(glyph, { rotate: ['0turn', '-1turn'] }, springEasing(SPRING.smooth));
    const panel = active();
    if (panel) play(panel);
  });

  let onScreen = false;
  const update = (): void => {
    seen = onScreen && document.visibilityState === 'visible';
    if (seen) resume();
    else pause();
  };
  new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? onScreen;
    update();
  }).observe(stage);
  document.addEventListener('visibilitychange', update);

  // It plays once, as it comes well into view. A stage already on screen when the script runs was painted whole
  // before it, so it stays whole: nothing a visitor has seen empties out to play.
  const box = stage.getBoundingClientRect();
  const first = active();
  if (calm(stage) || !first || (box.top < innerHeight && box.bottom > 0)) return;
  startPanel(first);
  startTree(first);
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      const panel = active();
      if (!played && panel) play(panel);
    },
    { rootMargin: '0px 0px -30% 0px' },
  );
  near.observe(stage);
}
