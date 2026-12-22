import { sheet } from '../crumza/components/sheet';
import { announce } from '../crumza/lib/announce';
import { onBackdrop } from '../crumza/lib/dom';
import {
  animate,
  byKeyboard,
  calm,
  type Disposer,
  EASE_IN,
  EASE_OUT,
  SPRING,
  Spring,
  springEasing,
} from '../crumza/lib/motion';
import { highlight } from '../docs/highlight';
import { ensureMotionSheet } from '../icon-motion';
import { htmlCode, type IconLook, type IconSource, reactCode, STAGE_LOOK } from '../pages/icon-code';
import type { StageIcon } from '../pages/icon-showcase';
import { happened } from '../visits';
import { choices } from './choices';
import type { FieldIcon, IconField } from './icon-field';
import { iconPlayer } from './icon-player';
import { iconStrip } from './icon-strip';

export interface IconStage {
  /** Opens an icon from the field: it flies from its place into the stage. */
  open(icon: FieldIcon): void;
  /** Connects the field the stage borrows its icons from. */
  attach(field: IconField): void;
  /** Starts fetching what the stage shows of an icon, ahead of its opening: a pointer rests on it, focus or a press. */
  prepare(slug: string): Promise<StageIcon | null>;
}

/** Below this width the stage is a bottom sheet, as the site's phone layout begins. */
const PHONE = '(max-width: 719.98px)';

/** An icon's markup as it is drawn, without what this page set on it. */
const markupOf = (svg: SVGSVGElement): string => {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute('data-playing');
  copy.removeAttribute('style');
  copy.style.removeProperty('visibility');
  return copy.outerHTML;
};

/**
 * The stage: a dialog on wider screens, a bottom sheet with the kit's sheet motion on phones. The chosen icon travels
 * from the field into it and back. Live controls set its size, style, colour, speed and what plays it, X-ray pulls it
 * apart into its named parts, and the install command and code follow every change.
 */
export function iconStage(dialog: HTMLDialogElement): IconStage {
  const find = <T extends Element>(selector: string): T => {
    const found = dialog.querySelector<T>(selector);
    if (!found) throw new Error(`The icon stage has no ${selector}`);
    return found;
  };
  const surface = find<HTMLElement>('.icon-stage-surface');
  const body = find<HTMLElement>('.icon-stage-body');
  const flyer = find<HTMLElement>('.icon-flyer');
  const well = find<HTMLButtonElement>('[data-icon-well]');
  const big = find<HTMLElement>('[data-icon-big]');
  const xrayBox = find<HTMLElement>('[data-icon-xray]');
  const xrayToggle = find<HTMLInputElement>('[data-icon-xray-toggle]');
  const name = find<HTMLElement>('[data-icon-name]');
  const summary = find<HTMLElement>('[data-icon-summary]');
  const motion = find<HTMLElement>('[data-icon-motion]');
  const install = find<HTMLButtonElement>('.icon-install .cz-copy');
  const docs = find<HTMLAnchorElement>('[data-icon-docs]');
  const docsLabel = find<HTMLElement>('[data-icon-docs-label]');
  const plays = find<HTMLElement>('[data-icon-plays]');
  const colours = find<HTMLElement>('[data-icon-colours]');
  const steps = [...dialog.querySelectorAll<HTMLButtonElement>('[data-icon-step]')];
  const place = find<HTMLElement>('[data-icon-place]');
  const htmlPanel = find<HTMLElement>('.docs-code-panel[data-framework="html"] code');
  const reactPanel = find<HTMLElement>('.docs-code-panel[data-framework="react"] code');

  let field: IconField | null = null;
  let icon: FieldIcon | null = null;
  let look: IconLook = { ...STAGE_LOOK };
  let xray = false;
  let mode: 'dialog' | 'sheet' = 'dialog';
  let detach: Disposer | null = null;
  // Each opening and closing takes a number, so a motion that something newer cut short does not finish later.
  let generation = 0;
  let closing = false;
  let landed = false;

  const drawn = (): SVGSVGElement | null => big.querySelector('svg');
  const player = iconPlayer(dialog, big);
  const { replay } = player;
  // Each icon's words and code come in a small file of its own, fetched once and kept.
  const where = dialog.dataset.iconData ?? '/icons/data/';
  const known = new Map<string, StageIcon>();
  const revision = dialog.dataset.iconRevision;
  const refresh = find<HTMLAnchorElement>('[data-icon-refresh]');
  const stale = new Set<string>();
  const asked = new Map<string, Promise<StageIcon | null>>();
  const prepare = (slug: string): Promise<StageIcon | null> => {
    const already = asked.get(slug);
    if (already) return already;
    const request = fetch(`${where}${slug}.json`)
      .then((response) => (response.ok ? (response.json() as Promise<StageIcon>) : null))
      .catch(() => null)
      .then((arrived) => {
        // An old tab can see newer JSON on its first hover after an update.
        // Keep its original inline SVG until the stylesheet and data match.
        if (arrived && revision && arrived.revision !== revision) {
          stale.add(slug);
          if (icon?.slug === slug) refresh.hidden = false;
          return null;
        }
        if (arrived) {
          known.set(slug, arrived);
          ensureMotionSheet(arrived.sheet);
        }
        // A request that failed may be asked again.
        else asked.delete(slug);
        return arrived;
      });
    asked.set(slug, request);
    return request;
  };
  const info = (): StageIcon | undefined => (icon ? known.get(icon.slug) : undefined);
  const source = (): IconSource | null => {
    const data = info();
    return icon && data ? { slug: icon.slug, name: icon.name, component: data.component, markup: data.markup } : null;
  };

  // The code follows every change, once a frame.
  let coding = 0;
  const code = (): void => {
    if (coding) return;
    coding = requestAnimationFrame(() => {
      coding = 0;
      const chosen = source();
      if (!chosen) {
        htmlPanel.textContent = '';
        reactPanel.textContent = '';
        return;
      }
      if (icon) docs.href = `/docs/icons/${icon.slug}/${look.variant === 'fill' ? '?style=solid' : ''}`;
      htmlPanel.innerHTML = highlight(htmlCode(chosen, look), 'html');
      reactPanel.innerHTML = highlight(reactCode(chosen, look), 'tsx');
    });
  };

  /** Sets the look on the drawing and on what draws beside it: the well's parts, and the copy in flight. */
  const dress = (): void => {
    player.setDuration((info()?.duration ?? Number(icon?.button.dataset.ms ?? 0)) / look.speed);
    for (const host of [well, flyer]) {
      host.style.setProperty('--cz-ani-speed', String(look.speed));
      host.style.setProperty('--stage-ink', look.colour ?? 'var(--cz-ink)');
    }
    for (const sprite of [drawn(), flyer.querySelector('svg'), ...xrayBox.querySelectorAll('svg')]) {
      if (sprite) sprite.dataset.variant = look.variant;
    }
    for (const svg of [drawn(), flyer.querySelector('svg')]) {
      if (!svg) continue;
      svg.style.setProperty('--cz-ani-size', `${look.size}px`);
      if (look.plays === 'loop') svg.setAttribute('data-trigger', 'loop');
      else svg.removeAttribute('data-trigger');
    }
    for (const svg of well.querySelectorAll<SVGSVGElement>('.icon-beside svg')) {
      svg.dataset.variant = look.variant;
      svg.style.setProperty('--cz-ani-size', `${look.size}px`);
    }
  };

  /** Draws the icon large, from the stage's data, or from the field's own drawing until that arrives. */
  const draw = (): void => {
    const data = info();
    player.reset();
    big.innerHTML = data?.markup ?? (icon ? markupOf(icon.glyph) : '');
    dress();
    motion.textContent = data?.motion ?? '';
    if (xray) apart(true);
    code();
  };

  /** The words and the commands of the open icon. */
  const fill = (): void => {
    if (!icon) return;
    const data = info();
    refresh.hidden = !stale.has(icon.slug);
    name.textContent = icon.name;
    summary.textContent = data?.summary ?? '';
    well.setAttribute('aria-label', `Play ${icon.name}`);
    const command = `npx crumza add icon-${icon.slug}`;
    const shown = install.querySelector('code');
    if (shown) shown.textContent = command;
    install.setAttribute('aria-label', `Copy ${command}`);
    docs.href = `/docs/icons/${icon.slug}/${look.variant === 'fill' ? '?style=solid' : ''}`;
    docsLabel.textContent = `${icon.name} in the docs`;
    code();
  };

  // The icons beside the open one, in the order the field shows them. After the last comes the first.
  const strip = iconStrip(well, [big, xrayBox], (by) => step(by));
  const neighbour = (list: readonly FieldIcon[], by: number): FieldIcon | undefined => {
    const at = list.findIndex(({ slug }) => slug === icon?.slug);
    return at < 0 ? undefined : list[(at + by + 2 * list.length) % list.length];
  };
  /** Says where the open icon stands, and draws the icons on either side of it. */
  const stand = (): string => {
    const list = field?.list() ?? [];
    const alone = list.length < 2;
    const [before, after] = [neighbour(list, -1), neighbour(list, 1)];
    const drawing = (waiting: FieldIcon | undefined): SVGSVGElement | null => {
      if (!waiting || alone) return null;
      const box = document.createElement('span');
      box.innerHTML = markupOf(waiting.glyph);
      const svg = box.querySelector('svg');
      svg?.removeAttribute('data-trigger');
      return svg;
    };
    strip.wait(drawing(before), drawing(after));
    for (const button of steps) {
      const back = button.dataset.iconStep === '-1';
      button.hidden = alone;
      button.setAttribute('aria-label', `${back ? 'Previous' : 'Next'} icon, ${(back ? before : after)?.name ?? ''}`);
    }
    // Asked for now, so they are there when their turn comes.
    for (const by of [-2, -1, 1, 2]) {
      const waiting = neighbour(list, by);
      if (waiting) void prepare(waiting.slug);
    }
    const at = list.findIndex(({ slug }) => slug === icon?.slug) + 1;
    place.textContent = at > 0 ? `${at} of ${list.length}` : '';
    return place.textContent;
  };

  // X-ray: the icon comes apart into its named parts, each a drawing of the whole with that part in ink, still moving.
  const parts = (): HTMLElement[] => [...xrayBox.querySelectorAll<HTMLElement>('.icon-part')];
  function apart(instant: boolean): void {
    const svg = drawn();
    if (!svg) return;
    const names = [
      ...new Set([...svg.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part') ?? '')),
    ].filter(Boolean);
    const columns = names.length === 1 ? 1 : names.length <= 4 ? 2 : names.length <= 9 ? 3 : 4;
    const room = well.clientWidth - 48 - (columns - 1) * 12;
    const size = Math.max(
      28,
      Math.min(
        names.length === 1 ? 152 : 96,
        Math.floor(room / columns) - 12,
        Math.floor((well.clientHeight - 32) / Math.ceil(names.length / columns)) - 34,
      ),
    );
    xrayBox.style.setProperty('--columns', String(columns));
    const markup = markupOf(svg);
    xrayBox.replaceChildren(
      ...names.map((part) => {
        const tile = document.createElement('span');
        tile.className = 'icon-part';
        tile.innerHTML = markup;
        const copy = tile.querySelector('svg');
        copy?.setAttribute('data-trigger', 'loop');
        copy?.style.setProperty('--cz-ani-size', `${size}px`);
        for (const each of copy?.querySelectorAll(`[data-part="${CSS.escape(part)}"]`) ?? []) {
          each.setAttribute('data-xray-on', '');
        }
        const label = document.createElement('code');
        label.textContent = part;
        tile.append(label);
        return tile;
      }),
    );
    xrayBox.hidden = false;
    well.dataset.xray = '';
    if (instant || calm()) {
      svg.style.visibility = 'hidden';
      return;
    }
    // The parts start as the whole icon, stacked where it is drawn, then each flies to its own place.
    xrayBox.dataset.stacked = '';
    const from = svg.getBoundingClientRect();
    svg.style.visibility = 'hidden';
    parts().forEach((tile, i) => {
      const copy = tile.querySelector('svg');
      if (!copy) return;
      const to = copy.getBoundingClientRect();
      void animate(
        copy,
        {
          transform: [
            `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / (to.width || 1)})`,
            'none',
          ],
        },
        { ...springEasing(SPRING.smooth), delay: 40 + i * 26, fill: 'backwards' },
      );
    });
    requestAnimationFrame(() => requestAnimationFrame(() => delete xrayBox.dataset.stacked));
  }
  function together(instant: boolean): void {
    const svg = drawn();
    const done = (): void => {
      if (xray) return;
      xrayBox.hidden = true;
      xrayBox.replaceChildren();
      delete xrayBox.dataset.stacked;
      delete well.dataset.xray;
      svg?.style.removeProperty('visibility');
    };
    const tiles = parts();
    if (instant || calm() || !svg || tiles.length === 0) {
      done();
      return;
    }
    // Each part flies back into the whole, and the whole takes over where they meet.
    xrayBox.dataset.stacked = '';
    const to = svg.getBoundingClientRect();
    void Promise.all(
      tiles.map((tile, i) => {
        const copy = tile.querySelector('svg');
        if (!copy) return undefined;
        const from = copy.getBoundingClientRect();
        return animate(
          copy,
          {
            transform: [
              'none',
              `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / (from.width || 1)})`,
            ],
          },
          { ...springEasing(SPRING.snappy), delay: (tiles.length - 1 - i) * 16, fill: 'forwards' },
        );
      }),
    ).then(done);
  }
  const setXray = (on: boolean, instant: boolean): void => {
    if (xray === on) return;
    xray = on;
    xrayToggle.checked = on;
    if (on) apart(instant);
    else together(instant);
  };

  // The flight: a copy of the drawing above everything, from the field's icon to the stage's, and back.
  const flight = new Spring(0, { onUpdate: () => paint() });
  const radius = (element: Element): number => Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
  let corners: [number, number] = [16, 30];
  function paint(): void {
    const svg = drawn();
    if (!icon || !svg) return;
    const p = flight.value;
    const a = icon.glyph.getBoundingClientRect();
    const b = svg.getBoundingClientRect();
    const width = a.width + (b.width - a.width) * p;
    flyer.style.translate = `${a.left + (b.left - a.left) * p}px ${a.top + (b.top - a.top) * p}px`;
    flyer.style.scale = String(width / (b.width || 1));
    if (mode !== 'dialog') return;
    // The stage's surface grows out of the icon's place in the field, and the page dims behind it.
    const room = dialog.getBoundingClientRect();
    const place = icon.button.getBoundingClientRect();
    const rest = 1 - Math.max(0, Math.min(1, p));
    const inset = `${(place.top - room.top) * rest}px ${(room.right - place.right) * rest}px ${(room.bottom - place.bottom) * rest}px ${(place.left - room.left) * rest}px`;
    const round = corners[0] + (corners[1] - corners[0]) * (1 - rest);
    surface.style.inset = inset;
    surface.style.borderRadius = `${round}px`;
    // What the stage holds shows only within its surface while that grows or shrinks.
    body.style.clipPath = rest > 0.001 ? `inset(${inset} round ${round}px)` : '';
    dialog.style.setProperty('--stage-open', String(Math.max(0, Math.min(1, p))));
  }
  const launch = (): void => {
    const svg = drawn();
    if (!svg) return;
    const copy = svg.cloneNode(true) as SVGSVGElement;
    copy.style.removeProperty('visibility');
    flyer.replaceChildren(copy);
    dress();
    try {
      if (!flyer.matches(':popover-open')) flyer.showPopover();
    } catch {
      // Without popovers the stage still opens; the icon simply appears in it.
    }
    svg.style.visibility = 'hidden';
  };
  const land = (): void => {
    try {
      if (flyer.matches(':popover-open')) flyer.hidePopover();
    } catch {}
    flyer.replaceChildren();
    if (!xray) drawn()?.style.removeProperty('visibility');
  };
  /** Waits until the stage's drawing stops moving under the copy, as a sheet still sliding in carries it. */
  const steady = (): Promise<void> =>
    new Promise((resolve) => {
      let last = '';
      const check = (): void => {
        const box = drawn()?.getBoundingClientRect();
        const now = box ? `${Math.round(box.left)},${Math.round(box.top)},${Math.round(box.width)}` : '';
        if (now === last) {
          resolve();
          return;
        }
        last = now;
        paint();
        requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
    });

  /** The stage's parts settle in one after another, as the kit's dialogs do. */
  const staggered = (): HTMLElement[] => [...dialog.querySelectorAll<HTMLElement>('[data-stagger]')];
  const enter = (): void => {
    if (calm()) return;
    staggered().forEach((part, i) => {
      const delay = (mode === 'dialog' ? 120 : 70) + Math.min(i, 6) * 34;
      part.animate({ opacity: [0, 1] }, { duration: 300, delay, easing: EASE_OUT, fill: 'backwards' });
      part.animate({ translate: ['0 10px', '0 0'] }, { ...springEasing(SPRING.smooth), delay, fill: 'backwards' });
    });
  };

  // A command for the kit's sheet, as a commandfor button would send it.
  const command = (name: string, from: Element | null = null): void => {
    const event = new Event('command', { cancelable: true });
    Object.defineProperties(event, { command: { value: name }, source: { value: from } });
    dialog.dispatchEvent(event);
  };

  /** Puts an icon in the middle, with its words and its code. Returns where it stands among the others. */
  const take = (target: FieldIcon): string => {
    icon = target;
    const words = stand();
    fill();
    draw();
    // Shown before its data arrived, the field's own drawing stays on the stage and the rest fills in when it lands.
    if (!known.has(target.slug)) {
      void prepare(target.slug).then((arrived) => {
        if (!arrived || icon !== target) return;
        fill();
        dress();
        motion.textContent = arrived.motion;
      });
    }
    field?.lend(target);
    return words;
  };
  /** The icon in the middle plays once, so its motion shows without a hover. */
  const show = (): void => {
    const svg = drawn();
    if (svg && look.plays !== 'loop' && !xray && !player.busy()) replay(svg);
  };

  /** Keeps the stage's top where it is, so the next icon, whose name or summary is longer, does not move it. */
  const hold = (): void => {
    dialog.style.removeProperty('margin-block');
    if (mode !== 'dialog') return;
    const { top } = dialog.getBoundingClientRect();
    dialog.style.marginBlock = `${top}px auto`;
    // The arrows outside stand at the middle of the window, however tall the stage is.
    dialog.style.setProperty('--stage-top', `${top}px`);
  };
  window.addEventListener('resize', () => dialog.open && hold());

  const open = (target: FieldIcon): void => {
    if (dialog.open || !field) return;
    const mine = ++generation;
    happened('icon', target.slug);
    setXray(false, true);
    take(target);
    mode = matchMedia(PHONE).matches ? 'sheet' : 'dialog';
    dialog.dataset.mode = mode;
    dialog.classList.toggle('cz-sheet', mode === 'sheet');
    if (mode === 'sheet') {
      const behaviour = sheet(dialog);
      // The sheet carries the icon down as it goes; the icon is home the moment the sheet has left the screen, which is
      // before its spring has quite settled and the dialog closes.
      let arrived = false;
      const leaving = new MutationObserver(() => {
        const height = dialog.offsetHeight;
        const drag = Number.parseFloat(dialog.style.getPropertyValue('--cz-drag')) || 0;
        if (height === 0) return;
        // It opens from below the screen too, so only a sheet that has come up can be leaving.
        if (drag < height / 2) arrived = true;
        if (!arrived || !icon || landed || drag < height) return;
        landed = true;
        field?.restore(icon, true);
      });
      leaving.observe(dialog, { attributeFilter: ['style'] });
      detach = () => {
        leaving.disconnect();
        behaviour();
      };
      command('show-modal', target.button);
    } else {
      dialog.showModal();
      hold();
    }
    // The stage takes the focus itself: a screen reader hears its name and summary, and Tab goes on to Close.
    dialog.focus({ preventScroll: true });
    corners = [radius(target.button) || 16, radius(surface) || 30];
    enter();
    if (calm()) {
      flight.jump(1);
      paint();
      return;
    }
    flight.jump(0);
    launch();
    paint();
    void flight
      .to(1, SPRING.smooth)
      .settled()
      .then(steady)
      .then(() => {
        if (mine !== generation || !flyer.childElementCount) return;
        land();
        show();
      });
  };

  // All that the stage says of an icon changes with it, so all of it comes in from the side the icon comes from.
  const words = [name, install, summary, place, htmlPanel.parentElement, reactPanel.parentElement, docs, motion];
  const follow = (by: 1 | -1): void => {
    for (const [i, part] of words.entries()) {
      if (!part) continue;
      const from = { opacity: [0, 1], translate: [`${by * 32}px 0`, '0 0'] };
      void animate(part, from, { ...springEasing(SPRING.smooth), delay: i * 12, fill: 'backwards' });
    }
  };

  /** Goes on to the icon beside the open one. */
  function step(by: 1 | -1): void {
    const target = neighbour(field?.list() ?? [], by);
    if (!dialog.open || closing || !icon || !field || !target || target.slug === icon.slug) return;
    const mine = ++generation;
    // One still flying in from the field has arrived.
    if (flyer.childElementCount) {
      flight.jump(1);
      land();
    }
    field.restore(icon, false);
    const where = take(target);
    // The page behind goes along, so the icon flies home to a place that can be seen.
    field.reveal(target);
    announce(`${target.name}, ${where}`);
    follow(by);
    void strip.move(by).then(() => {
      if (mine !== generation) return;
      // Those only passed on the way were not opened.
      happened('icon', target.slug);
      show();
    });
  }
  for (const button of steps) button.addEventListener('click', () => step(button.dataset.iconStep === '1' ? 1 : -1));
  dialog.addEventListener('keydown', (event) => {
    const by = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : null;
    if (!by || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // A slider, a choice, the colours and code wider than its box have a use of their own for the arrows.
    if (event.target instanceof Element && event.target.closest('input, [role="toolbar"], .docs-pre')) return;
    event.preventDefault();
    step(by);
  });

  const close = (): void => {
    if (!dialog.open || closing) return;
    if (mode === 'sheet') {
      command('close');
      return;
    }
    closing = true;
    strip.land();
    const mine = ++generation;
    if (calm() || !icon) {
      landed = true;
      dialog.close();
      return;
    }
    // The stage's parts fade as its surface shrinks back into the icon's place, and the icon flies home.
    for (const part of [...staggered(), xrayBox]) {
      part.animate({ opacity: [1, 0] }, { duration: 120, easing: EASE_IN, fill: 'forwards' });
    }
    if (xray) setXray(false, true);
    launch();
    paint();
    void flight
      .to(0, SPRING.snappy)
      .settled()
      .then(() => {
        if (mine !== generation) return;
        landed = true;
        dialog.close();
      });
  };

  // Escape, a click on the dimmed page and the close button all close it; on a phone the sheet handles its own.
  dialog.addEventListener('cancel', (event) => {
    if (mode !== 'dialog') return;
    event.preventDefault();
    close();
  });
  onBackdrop(
    dialog,
    () => {
      if (mode === 'dialog') close();
    },
    new AbortController().signal,
  );
  find<HTMLButtonElement>('[data-icon-close]').addEventListener('click', close);

  // However it closed, the icon goes home and the focus with it.
  dialog.addEventListener('close', () => {
    generation += 1;
    flight.stop();
    land();
    for (const part of [...staggered(), xrayBox]) for (const running of part.getAnimations()) running.cancel();
    surface.style.removeProperty('inset');
    surface.style.removeProperty('border-radius');
    body.style.removeProperty('clip-path');
    dialog.style.removeProperty('--stage-open');
    dialog.style.removeProperty('margin-block');
    strip.land();
    detach?.();
    detach = null;
    dialog.classList.remove('cz-sheet');
    delete dialog.dataset.mode;
    setXray(false, true);
    const home = icon;
    if (home && field) {
      if (!landed) field.restore(home, true);
      else if (mode === 'dialog') field.restore(home, false);
      home.button.focus({ preventScroll: true });
    }
    icon = null;
    landed = false;
    closing = false;
  });

  // A hover keeps its full gesture when the pointer moves down to pause or scrub.
  const preview = () => {
    const svg = drawn();
    if (svg && look.plays === 'hover' && !xray && !player.busy()) replay(svg);
  };
  well.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') preview();
  });
  well.addEventListener('focus', () => {
    if (well.matches(':focus-visible')) preview();
  });
  // Pressing the well plays the icon from the start, unless it loops already or lies apart.
  well.addEventListener('click', () => {
    const svg = drawn();
    if (svg && !xray && look.plays !== 'loop') replay(svg);
  });

  xrayToggle.addEventListener('change', () => {
    if (closing) return;
    if (flyer.childElementCount) land();
    setXray(xrayToggle.checked, byKeyboard());
  });

  // The field and the stage share a style. A change in either follows through to the copied markup.
  document.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.hasAttribute('data-icon-style') || !input.checked) return;
    const variant = input.value === 'fill' ? 'fill' : 'line';
    if (look.variant === variant) return;
    look = { ...look, variant };
    const address = new URL(location.href);
    if (variant === 'fill') address.searchParams.set('style', 'solid');
    else address.searchParams.delete('style');
    history.replaceState(history.state, '', address);
    for (const radio of document.querySelectorAll<HTMLInputElement>('[data-icon-style]')) {
      if (radio.value !== variant || radio.checked) continue;
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const moving = !calm() && !byKeyboard();
    const drawings = document.querySelectorAll<SVGSVGElement>('.icon-field .cz-ani,.icon-print .cz-ani');
    const onScreen =
      moving && !dialog.open
        ? [...drawings].filter((svg) => {
            // Only a drawing that changes springs: one the address already drew in this style stays still.
            if (svg.dataset.variant === variant) return false;
            const rect = svg.getBoundingClientRect();
            return rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight;
          })
        : [];
    for (const svg of drawings) svg.dataset.variant = variant;
    for (const [i, svg] of onScreen.entries()) {
      void animate(
        svg,
        { transform: ['scale(.72) rotate(-5deg)', 'none'] },
        { ...springEasing(SPRING.lively), delay: Math.min(i * 6, 140) },
      );
    }
    dress();
    code();
    const current = drawn();
    if (current && moving && dialog.open) {
      void animate(current, { scale: [0.9, 1] }, springEasing(SPRING.lively));
      if (look.plays !== 'loop' && !xray) replay(current);
    }
  });
  // The controls: size and speed on sliders, a colour, and what plays it.
  dialog.addEventListener('input', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.dataset.iconLook) return;
    const value = Number(input.value);
    const key = input.dataset.iconLook;
    if (key !== 'size' && key !== 'speed') return;
    look = { ...look, [key]: value };
    const words = key === 'size' ? `${value} px` : `${value}×`;
    input.setAttribute('aria-valuetext', words);
    const output = dialog.querySelector(`[data-icon-value="${key}"]`);
    if (output) output.textContent = words;
    dress();
    code();
  });
  dialog.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.dataset.iconLook !== 'speed') return;
    const svg = drawn();
    if (svg && !xray && !byKeyboard() && look.plays !== 'loop' && !player.busy()) replay(svg);
  });
  plays.addEventListener('change', (event) => {
    const value = (event.target as HTMLInputElement).value;
    if (value !== 'hover' && value !== 'loop' && value !== 'press') return;
    player.reset();
    look = { ...look, plays: value };
    dress();
    // Changing iteration count can reuse the current CSS animation. In that case
    // there is no second animationstart to reconnect the transport.
    const svg = drawn();
    if (svg && value === 'loop') replay(svg);
    code();
  });
  const paintColour = choices(colours, (value) => {
    const chosen = colours.querySelector<HTMLButtonElement>(`button[value="${CSS.escape(value)}"]`);
    look = { ...look, colour: chosen?.dataset.colour ?? null };
    paintColour(value);
    dress();
    code();
  });
  paintColour('ink', true);
  dress();

  return {
    open,
    attach: (connected) => {
      field = connected;
    },
    prepare,
  };
}
