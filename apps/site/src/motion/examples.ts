import { sum } from '../crumza/components/scrub';
import { byKeyboard, calm, roll, SPRING, Spring, springEasing, transitionPanel } from '../crumza/lib/motion';
import { printDefaults as defaults, printNames, renderPrint, twistLimit } from '../prints';
import { curve, curveHeight, heights } from '../sales';
import { player } from './player';

const amount = (n: number) => n.toLocaleString('en-US');
const dates = ['24–30 June', '1–30 June', 'Jan–Dec'];
const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function analytics(root: HTMLElement): void {
  const total = root.querySelector<HTMLElement>('[data-sales-total]');
  const label = root.querySelector<HTMLElement>('[data-sales-label]');
  const area = root.querySelector<HTMLElement>('.sales-chart');
  const input = area?.querySelector('input');
  const line = area?.querySelector('[data-sales-line]');
  const fill = area?.querySelector('[data-sales-fill]');
  const selected = () => root.querySelector<HTMLInputElement>('input[name="period"]:checked');
  if (!total || !label || !area || !input || !line || !fill) return;
  let period = 1;
  let values: number[] = [];
  let points: number[] = [];
  let target: number[] = [];
  let from: number[] = [];
  const morph = new Spring(1, {
    precision: 0.001,
    onUpdate(t) {
      points = target.map((y, i) => y * t + (from[i] ?? y) * (1 - t));
      const d = curve(points);
      line.setAttribute('d', d);
      fill.setAttribute('d', `${d}V160H0Z`);
    },
  });
  const date = (i: number) => (period === 2 ? months[i] : `${i + (period === 0 ? 24 : 1)} June`);
  const display = (value: number, instant: boolean) => {
    const text = amount(value);
    if (instant || byKeyboard() || calm(root)) {
      total.textContent = text;
      total.dataset.value = text;
    } else void roll(total, text);
  };
  const overview = (instant = false) => {
    area.removeAttribute('data-inspect');
    label.textContent = dates[period] ?? '';
    display(
      values.reduce((sum, n) => sum + n, 0),
      instant,
    );
  };
  const change = () => {
    const field = selected();
    if (!field) return;
    const first = !values.length;
    period = Number(field.value);
    const ticks = [
      ['24 Jun', '27 Jun', '30 Jun'],
      ['1 Jun', '15 Jun', '30 Jun'],
      ['Jan', 'Jun', 'Dec'],
    ][period];
    root.querySelectorAll('.sales-dates span').forEach((tick, i) => {
      tick.textContent = ticks?.[i] ?? '';
    });
    values = (field.dataset.values ?? '').split(',').map(Number);
    input.max = String(values.length - 1);
    input.value = input.max;
    input.setAttribute('aria-valuetext', `${date(values.length - 1)}, $${amount(values.at(-1) ?? 0)}`);
    from = points;
    target = heights(values);
    if (first || byKeyboard() || calm(root)) morph.jump(1);
    else morph.jump(0).to(1);
    overview(first);
  };
  const inspect = () => {
    const i = input.valueAsNumber;
    const value = values[i] ?? 0;
    const fraction = i / (values.length - 1);
    if (!morph.resting) morph.jump(1);
    const y = curveHeight(points, fraction);
    area.style.setProperty('--x', `${fraction * 100}%`);
    area.style.setProperty('--y', `${y / 1.6}%`);
    area.setAttribute('data-inspect', '');
    label.textContent = date(i) ?? '';
    display(value, true);
    input.setAttribute('aria-valuetext', `${date(i)}, $${amount(value)}`);
  };
  change();
  root.querySelector('.cz-segmented')?.addEventListener('change', change);
  input.addEventListener('input', inspect);
  input.addEventListener('focus', inspect);
  input.addEventListener('blur', () => overview(true));
  input.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || event.buttons) return;
    const rect = input.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const i = Math.round((input.matches(':dir(rtl)') ? 1 - x : x) * (values.length - 1));
    if (i === input.valueAsNumber && area.hasAttribute('data-inspect')) return;
    input.value = String(i);
    inspect();
  });
  input.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !input.matches(':focus-visible')) overview();
  });
}

function gallery(root: HTMLElement): void {
  const layout = root.querySelector<HTMLElement>('.layout-preview');
  const dialog = root.querySelector('dialog');
  const picture = dialog?.querySelector('img');
  const download = dialog?.querySelector('a');
  const name = dialog?.querySelector('h3');
  if (!layout || !dialog || !picture || !download || !name) return;
  const files = [...layout.querySelectorAll('button')];
  const images = [...layout.querySelectorAll('img')];
  const picks = [...root.querySelectorAll<HTMLButtonElement>('.print-roll button')];
  const depth = root.querySelector<HTMLInputElement>('[data-depth]');
  const twist = root.querySelector<HTMLInputElement>('[data-twist]');
  const reset = root.querySelector<HTMLButtonElement>('[data-reset-print]');
  const save = root.querySelector<HTMLAnchorElement>('[data-print-save]');
  const heading = root.querySelector('[data-art-title]');
  const number = root.querySelector('[data-art-number]');
  if (!depth || !twist || !reset || !save || !heading || !number) return;
  const settings = picks.map(() => ({ ...defaults }));
  const thumbnails = picks.map((pick) => pick.querySelector('img'));
  const original = (state: typeof defaults) => state.depth === defaults.depth && state.twist === defaults.twist;
  let chosen = 0;
  let current = 0;
  let frame = 0;
  const choose = (at: number) => {
    current = (at + files.length) % files.length;
    const source = images[current];
    if (!source) return;
    const file = files[current]?.querySelector('span')?.textContent ?? 'Print.svg';
    picture.src = source.src;
    name.textContent = file;
    download.href = source.src;
    download.download = file;
  };
  const syncFiles = () => {
    files.forEach((file, i) => {
      file.toggleAttribute('data-current', chosen === i);
      file.inert = layout.dataset.layoutChoice === 'canvas' && chosen !== i;
    });
  };
  const controls = [depth, twist].map((field) => ({
    field,
    key: field === depth ? ('depth' as const) : ('twist' as const),
    reading: field.closest('.print-control')?.querySelector<HTMLInputElement>('[data-reading]'),
    unit: field === depth ? '%' : '°',
  }));
  const dial = root.querySelector<SVGElement>('.print-angle');
  const syncFields = () => {
    const state = settings[chosen];
    if (!state) return;
    reset.disabled = original(state);
    dial?.style.setProperty('--twist', `${state.twist}deg`);
    for (const { field, key, reading, unit } of controls) {
      const value = state[key];
      const display = String(frame ? Math.round(value) : value);
      if (reading && reading.value !== display) reading.value = display;
      const text = display + unit;
      if (field.getAttribute('aria-valuetext') !== text) field.setAttribute('aria-valuetext', text);
      if (field.valueAsNumber !== value) {
        field.valueAsNumber = value;
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  };
  // WebKit rasterises a second copy of the SVG at thumbnail size. Only the canvas
  // needs live playback. Catch up the selected thumbnail when playback stops.
  const syncThumbnail = (href: string) => {
    const thumbnail = thumbnails[chosen];
    if (thumbnail) thumbnail.src = href;
  };
  const paint = () => {
    const state = settings[chosen];
    const art = printNames[chosen];
    const image = images[chosen];
    if (!art || !state || !image) return;
    const href = original(state)
      ? `/art/${art.toLowerCase()}.svg`
      : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderPrint(art, state))}`;
    image.src = href;
    save.href = href;
    if (!frame) syncThumbnail(href);
  };
  // Animate the same parameter the slider edits. A download always matches the last drawn frame.
  const play = root.querySelector<HTMLButtonElement>('[data-animate-print]');
  let angle = 0;
  let time = 0;
  const stop = () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    time = 0;
    syncThumbnail(save.href);
    play?.setAttribute('aria-pressed', 'false');
    play?.querySelector('span')?.replaceChildren('Animate');
    syncFields();
  };
  const advance = (now: number) => {
    if (!time) time = now;
    if (now - time >= 16) {
      angle += Math.min(now - time, 80) * 0.00043;
      time = now;
      const state = settings[chosen];
      if (state) {
        const next = Math.round(Math.sin(angle) * twistLimit * 10) / 10;
        if (next !== state.twist) {
          state.twist = next;
          syncFields();
          paint();
        }
      }
    }
    frame = requestAnimationFrame(advance);
  };
  if (play) {
    const syncMotion = () => {
      play.hidden = calm(root);
      if (play.hidden || document.hidden) stop();
    };
    syncMotion();
    document.addEventListener('visibilitychange', syncMotion);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', syncMotion);
    new MutationObserver(syncMotion).observe(document.documentElement, { attributeFilter: ['data-motion'] });
    new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) stop();
    }).observe(root);
    play.addEventListener('click', () => {
      if (frame || calm(root)) return stop();
      const phase = Math.asin(twist.valueAsNumber / twistLimit);
      angle = Math.cos(angle) < 0 ? Math.PI - phase : phase;
      play.setAttribute('aria-pressed', 'true');
      play.querySelector('span')?.replaceChildren('Pause');
      frame = requestAnimationFrame(advance);
    });
  }
  save.addEventListener('click', stop);
  dialog.addEventListener('beforetoggle', stop);
  let dissolve: Animation | undefined;
  const clearOverlay = () => {
    dissolve?.cancel();
    layout.querySelector('[data-outgoing]')?.removeAttribute('data-outgoing');
  };
  const pick = (index: number) => {
    clearOverlay();
    stop();
    const old = chosen;
    chosen = index;
    picks.forEach((button, i) => {
      button.tabIndex = i === chosen ? 0 : -1;
      button.setAttribute('aria-pressed', String(i === chosen));
    });
    const title = printNames[chosen] ?? '';
    heading.textContent = title;
    save.download = `${title}.svg`;
    number.textContent = `${String(chosen + 1).padStart(2, '0')} / ${String(picks.length).padStart(2, '0')}`;
    syncFiles();
    syncFields();
    paint();
    const previous = files[old];
    if (previous && old !== chosen && layout.dataset.layoutChoice === 'canvas' && !calm(root) && !byKeyboard()) {
      // Fade the outgoing opaque art over the new one so the empty canvas never flashes.
      previous.setAttribute('data-outgoing', '');
      dissolve = previous.animate({ opacity: [1, 0] }, springEasing(SPRING.smooth));
      dissolve.onfinish = () => previous.removeAttribute('data-outgoing');
    }
  };
  for (const [i, button] of picks.entries()) {
    button.addEventListener('click', () => pick(i));
    button.addEventListener('keydown', (event) => {
      const direction = layout.matches(':dir(rtl)') ? -1 : 1;
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? picks.length - 1
            : event.key === 'ArrowRight'
              ? i + direction
              : event.key === 'ArrowLeft'
                ? i - direction
                : null;
      if (next === null) return;
      event.preventDefault();
      const item = picks[(next + picks.length) % picks.length];
      item?.focus({ preventScroll: true });
      item?.click();
    });
  }
  const setValue = (field: HTMLInputElement, value: number) => {
    field.valueAsNumber = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  for (const { field, key, reading } of controls) {
    field.addEventListener('pointerdown', stop);
    field.addEventListener('input', () => {
      const state = settings[chosen];
      if (!state || state[key] === field.valueAsNumber) return;
      const value = field.valueAsNumber;
      stop();
      state[key] = value;
      syncFields();
      paint();
    });
    if (!reading) continue;
    // Reuse the scrub field's arithmetic. Commit through the range so that steps,
    // limits, drag, keyboard, playback and the exported art all agree.
    const numeric = () => sum(reading.value.trim().replace(/[°%]$/, ''));
    // A first click replaces the whole value. WebKit otherwise places the caret
    // back under the pointer after focus, leaving the old digits in the calculation.
    reading.addEventListener('mousedown', (event) => {
      if (event.button !== 0 || reading.matches(':focus')) return;
      event.preventDefault();
      reading.focus();
    });
    reading.addEventListener('focus', () => {
      stop();
      reading.select();
    });
    reading.addEventListener('input', () => reading.removeAttribute('aria-invalid'));
    reading.addEventListener('keydown', (event) => {
      if (event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        reading.value = field.value;
        reading.blur();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (numeric() === null) reading.setAttribute('aria-invalid', 'true');
        else reading.blur();
      }
    });
    reading.addEventListener('blur', () => {
      const value = numeric();
      reading.removeAttribute('aria-invalid');
      if (value !== null) setValue(field, value);
      reading.value = field.value;
    });
  }
  // Keep tenths for dragging and animation. Arrow keys move by whole degrees.
  twist.addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    if (!horizontal && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    let change = event.key === 'ArrowUp' || event.key === 'ArrowRight' ? 1 : -1;
    if (horizontal && twist.matches(':dir(rtl)')) change *= -1;
    event.preventDefault();
    setValue(twist, twist.valueAsNumber + change * (event.shiftKey ? 10 : 1));
  });
  reset.addEventListener('click', () => {
    stop();
    settings[chosen] = { ...defaults };
    syncFields();
    paint();
  });
  pick(0);
  const moves: Animation[] = [];
  root.querySelector('.cz-segmented')?.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    clearOverlay();
    const before = images.map((image) => image.getBoundingClientRect());
    for (const move of moves.splice(0)) move.cancel();
    layout.dataset.layoutChoice = event.target.value;
    syncFiles();
    if (byKeyboard() || calm(root)) return;
    const after = images.map((image) => image.getBoundingClientRect());
    const source = before[chosen];
    images.forEach((image, i) => {
      const rect = before[i];
      const a = rect?.width ? rect : source;
      const b = after[i];
      if (!a || !b?.width) return;
      const x = a.x - b.x + (a.width - b.width) / 2;
      const y = a.y - b.y + (a.height - b.height) / 2;
      const timing = { ...springEasing(SPRING.smooth), delay: i === chosen ? 0 : i * 14, fill: 'backwards' as const };
      moves.push(
        image.animate(
          {
            translate: [`${x}px ${y}px`, '0 0'],
            scale: [rect?.width ? a.width / b.width : 0.6, 1],
            opacity: [rect?.width ? 1 : 0, 1],
          },
          timing,
        ),
      );
    });
  });
  const step = (direction: number) => {
    choose(current + direction);
    transitionPanel(picture, direction);
  };
  // Drag horizontally to twist the print. Leave taps for zoom and vertical swipes for the page.
  let drag: { id: number; x: number; value: number; width: number } | undefined;
  let moved = false;
  layout.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    moved = false;
    const art = files[chosen];
    if (!art || layout.dataset.layoutChoice !== 'canvas') return;
    art.setPointerCapture(event.pointerId);
    stop();
    drag = { id: event.pointerId, x: event.clientX, value: twist.valueAsNumber, width: art.clientWidth };
  });
  layout.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!moved && Math.abs(dx) < 6) return;
    moved = true;
    const direction = layout.matches(':dir(rtl)') ? -1 : 1;
    setValue(twist, drag.value + direction * (dx / drag.width) * twistLimit * 2);
  });
  layout.addEventListener('lostpointercapture', (event) => {
    if (event.pointerId === drag?.id) drag = undefined;
  });
  for (const [i, file] of files.entries())
    file.addEventListener('click', (event) => {
      if (moved && event.detail) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
        return;
      }
      stop();
      choose(i);
    });
  for (const button of dialog.querySelectorAll('button[value]'))
    button.addEventListener('click', () => step(Number(button.getAttribute('value'))));
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step((event.key === 'ArrowRight' ? 1 : -1) * (dialog.matches(':dir(rtl)') ? -1 : 1));
  });
}

export function examples(): void {
  const chart = document.querySelector<HTMLElement>('.playground .sales');
  const prints = document.querySelector<HTMLElement>('.playground .layouts');
  const sound = document.querySelector<HTMLElement>('.playground .sound');
  if (chart) analytics(chart);
  if (prints) gallery(prints);
  if (sound) player(sound);
}
