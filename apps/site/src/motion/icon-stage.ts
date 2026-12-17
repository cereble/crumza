import { sheet } from '../crumza/components/sheet';
import { play } from '../crumza/icons/icon';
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
import { type DesignSource, htmlCode, type IconLook, reactCode, STAGE_LOOK } from '../pages/icon-code';
import type { StageIcon } from '../pages/icon-showcase';
import { choices } from './choices';
import type { FieldIcon, IconField } from './icon-field';

export interface IconStage {
  /** Opens an icon from the field: it flies from its place into the stage. */
  open(icon: FieldIcon): void;
  /** Connects the field the stage borrows its icons from. */
  attach(field: IconField): void;
  /** Starts fetching what the stage shows of an icon, ahead of its opening: a pointer rests on it, focus or a press. */
  prepare(slug: string): void;
}

/** Below this width the stage is a bottom sheet, as the site's phone layout begins. */
const PHONE = '(max-width: 719.98px)';

/** A design's markup as it is drawn, without what this page set on it. */
const markupOf = (svg: SVGSVGElement): string => {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute('data-playing');
  copy.removeAttribute('style');
  copy.style.removeProperty('visibility');
  return copy.outerHTML;
};

/**
 * The stage: a dialog on wider screens, a bottom sheet with the kit's sheet motion on phones. The chosen icon travels
 * from the field into it and back. Live controls set its size, stroke, colour, speed and what plays it, the designs
 * switch, X-ray pulls it apart into its named parts, and the install command and code follow every change.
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
  const designs = find<HTMLElement>('[data-icon-designs]');
  const name = find<HTMLElement>('[data-icon-name]');
  const summary = find<HTMLElement>('[data-icon-summary]');
  const motion = find<HTMLElement>('[data-icon-motion]');
  const install = find<HTMLButtonElement>('.icon-install .cz-copy');
  const docs = find<HTMLAnchorElement>('[data-icon-docs]');
  const docsLabel = find<HTMLElement>('[data-icon-docs-label]');
  const plays = find<HTMLElement>('[data-icon-plays]');
  const colours = find<HTMLElement>('[data-icon-colours]');
  const htmlPanel = find<HTMLElement>('.docs-code-panel[data-framework="html"] code');
  const reactPanel = find<HTMLElement>('.docs-code-panel[data-framework="react"] code');

  let field: IconField | null = null;
  let icon: FieldIcon | null = null;
  let design = 0;
  let look: IconLook = { ...STAGE_LOOK };
  let xray = false;
  let mode: 'dialog' | 'sheet' = 'dialog';
  let detach: Disposer | null = null;
  // Each opening and closing takes a number, so a motion that something newer cut short does not finish later.
  let generation = 0;
  let closing = false;
  let landed = false;

  const drawn = (): SVGSVGElement | null => big.querySelector('svg');
  // Each icon's designs, words and code come in a small file of its own, fetched once and kept.
  const where = dialog.dataset.iconData ?? '/icons/data/';
  const known = new Map<string, StageIcon>();
  const asked = new Map<string, Promise<StageIcon | null>>();
  const prepare = (slug: string): Promise<StageIcon | null> => {
    const already = asked.get(slug);
    if (already) return already;
    const request = fetch(`${where}${slug}.json`)
      .then((response) => (response.ok ? (response.json() as Promise<StageIcon>) : null))
      .catch(() => null)
      .then((arrived) => {
        if (arrived) known.set(slug, arrived);
        // A request that failed may be asked again.
        else asked.delete(slug);
        return arrived;
      });
    asked.set(slug, request);
    return request;
  };
  const info = (): StageIcon | undefined => (icon ? known.get(icon.slug) : undefined);
  const source = (): DesignSource | null => {
    const chosen = info()?.designs[design];
    return icon && chosen
      ? { slug: icon.slug, name: icon.name, component: chosen.component, markup: chosen.markup }
      : null;
  };

  // The code follows every change, once a frame.
  let coding = 0;
  const code = (): void => {
    if (coding) return;
    coding = requestAnimationFrame(() => {
      coding = 0;
      const chosen = source();
      if (!chosen) return;
      htmlPanel.innerHTML = highlight(htmlCode(chosen, look), 'html');
      reactPanel.innerHTML = highlight(reactCode(chosen, look), 'tsx');
    });
  };

  /** Sets the look on the drawing and on what draws beside it: the well's parts, and the copy in flight. */
  const dress = (): void => {
    for (const host of [well, flyer]) {
      host.style.setProperty('--cz-ani-stroke', String(look.stroke));
      host.style.setProperty('--cz-ani-speed', String(look.speed));
      host.style.setProperty('--stage-ink', look.colour ?? 'var(--cz-ink)');
    }
    for (const svg of [drawn(), flyer.querySelector('svg')]) {
      if (!svg) continue;
      svg.style.setProperty('--cz-ani-size', `${look.size}px`);
      if (look.plays === 'press') svg.removeAttribute('data-trigger');
      else svg.setAttribute('data-trigger', look.plays);
    }
  };

  /** Draws the chosen design large, from the stage's data, or from the field's own drawing until that arrives. */
  const draw = (): void => {
    const chosen = info()?.designs[design];
    big.innerHTML = chosen?.markup ?? (icon ? markupOf(icon.glyph) : '');
    dress();
    motion.textContent = chosen?.motion ?? '';
    if (xray) apart(true);
    code();
  };

  /** The words, the designs and the commands of the open icon. */
  const fill = (): void => {
    if (!icon) return;
    const data = info();
    name.textContent = icon.name;
    summary.textContent = data?.summary ?? '';
    well.setAttribute('aria-label', `Play ${icon.name}`);
    const command = `npx crumza add icon-${icon.slug}`;
    const shown = install.querySelector('code');
    if (shown) shown.textContent = command;
    install.setAttribute('aria-label', `Copy ${command}`);
    docs.href = `/docs/icons/${icon.slug}/`;
    docsLabel.textContent = `${icon.name} in the docs`;
    const labels = [...designs.querySelectorAll('label')];
    labels.forEach((label, i) => {
      const each = data?.designs[i];
      label.hidden = !each;
      const radio = label.querySelector('input');
      if (radio) radio.checked = i === design;
      const glyph = label.querySelector('[data-icon-design-glyph]');
      const words = label.querySelector('[data-icon-design-name]');
      if (!each || !glyph || !words) return;
      glyph.innerHTML = each.markup.replace('<svg ', '<svg style="--cz-ani-size: 20px" ');
      words.textContent = each.label;
    });
    designs.hidden = (data?.designs.length ?? 1) < 2;
    // The plate finds the chosen design once the stage has its size.
    designs.querySelector('input:checked')?.dispatchEvent(new Event('change', { bubbles: true }));
    code();
  };

  // X-ray: the icon comes apart into its named parts, each a drawing of the whole with that part in ink, still moving.
  const parts = (): HTMLElement[] => [...xrayBox.querySelectorAll<HTMLElement>('.icon-part')];
  function apart(instant: boolean): void {
    const svg = drawn();
    if (!svg) return;
    const names = [
      ...new Set([...svg.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part') ?? '')),
    ].filter(Boolean);
    const columns = names.length <= 4 ? 2 : names.length <= 9 ? 3 : 4;
    const room = well.clientWidth - 48 - (columns - 1) * 12;
    const size = Math.max(36, Math.min(96, Math.floor(room / columns) - 24));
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

  const open = (target: FieldIcon): void => {
    if (dialog.open || !field) return;
    const mine = ++generation;
    icon = target;
    design = 0;
    setXray(false, true);
    fill();
    draw();
    // Opened before its data arrived, the field's own drawing stays on the stage and the rest fills in when it lands.
    if (!known.has(target.slug)) {
      void prepare(target.slug).then((arrived) => {
        if (!arrived || icon !== target || mine !== generation) return;
        fill();
        motion.textContent = info()?.designs[design]?.motion ?? '';
      });
    }
    mode = matchMedia(PHONE).matches ? 'sheet' : 'dialog';
    dialog.dataset.mode = mode;
    dialog.classList.toggle('cz-sheet', mode === 'sheet');
    field.lend(target);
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
    } else dialog.showModal();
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
        if (mine !== generation) return;
        land();
        // It arrives and plays once, so its motion shows without a hover.
        const svg = drawn();
        if (svg && look.plays !== 'loop' && !xray) play(svg);
      });
  };

  const close = (): void => {
    if (!dialog.open || closing) return;
    if (mode === 'sheet') {
      command('close');
      return;
    }
    closing = true;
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

  // Pressing the well plays the icon from the start, unless it loops already or lies apart.
  well.addEventListener('click', () => {
    const svg = drawn();
    if (svg && !xray && look.plays !== 'loop') play(svg);
  });

  designs.addEventListener('change', (event) => {
    const chosen = Number((event.target as HTMLInputElement).value);
    if (!icon || chosen === design) return;
    design = chosen;
    draw();
    const svg = drawn();
    if (!svg || byKeyboard() || calm()) return;
    void animate(svg, { scale: [0.55, 1] }, springEasing(SPRING.pop));
    void animate(svg, { opacity: [0, 1] }, { duration: 160, easing: EASE_OUT });
    if (look.plays !== 'loop' && !xray) play(svg);
  });
  xrayToggle.addEventListener('change', () => setXray(xrayToggle.checked, byKeyboard()));

  // The controls: size, stroke and speed on sliders, a colour, and what plays it.
  dialog.addEventListener('input', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.dataset.iconLook) return;
    const value = Number(input.value);
    const key = input.dataset.iconLook;
    if (key !== 'size' && key !== 'stroke' && key !== 'speed') return;
    look = { ...look, [key]: value };
    const words = key === 'size' ? `${value} px` : key === 'speed' ? `${value}×` : String(value);
    input.setAttribute('aria-valuetext', words);
    const output = dialog.querySelector(`[data-icon-value="${key}"]`);
    if (output) output.textContent = words;
    dress();
    code();
  });
  plays.addEventListener('change', (event) => {
    const value = (event.target as HTMLInputElement).value;
    if (value !== 'hover' && value !== 'loop' && value !== 'press') return;
    look = { ...look, plays: value };
    dress();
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
    prepare: (slug) => void prepare(slug),
  };
}
