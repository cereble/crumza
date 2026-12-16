import { byKeyboard, calm, roll, SPRING, springEasing, transitionPanel } from '../crumza/lib/motion';
import { choices } from './choices';
import { syncAppearance } from './desk';
import { cliFilm } from './film';
import { mailDemo } from './inbox';

function navigate(root: HTMLElement) {
  const steps = [...root.querySelectorAll<HTMLElement>('[data-tour-step]')];
  const bar = root.querySelector<HTMLElement>('.tour-bar');
  const controls = bar?.querySelector<HTMLElement>('[data-tour-controls]');
  const scene = controls?.querySelector<HTMLSelectElement>('[data-scene]');
  const prev = controls?.querySelector<HTMLButtonElement>('[data-prev]');
  const next = controls?.querySelector<HTMLButtonElement>('[data-next]');
  if (!bar || !controls || !scene || !prev || !next) return;
  let current = -1;
  // Reading and scrolling stay native. Follow the section just below the two sticky bars.
  const reflect = () => {
    const bounds = bar.getBoundingClientRect();
    // When the picker shares a row with the tools, the label changes as the
    // next heading crosses it. Stacked layouts follow the content below.
    const marker =
      Math.round(bounds.width) < root.clientWidth
        ? bounds.top + bounds.height / 2
        : bounds.bottom + (innerHeight - bounds.bottom) * 0.33;
    let index = 0;
    while (index + 1 < steps.length && (steps[index + 1]?.getBoundingClientRect().top ?? Infinity) <= marker) index++;
    if (index === current) return;
    current = index;
    scene.selectedIndex = index;
    prev.disabled = index === 0;
    next.disabled = index === steps.length - 1;
  };
  const go = (index: number) => {
    const step = steps[index];
    if (!step) return;
    // A distant destination should never sweep every other example past the reader.
    const instant = calm(root) || byKeyboard() || Math.abs(index - current) > 1;
    step.scrollIntoView({ block: 'start', behavior: instant ? 'instant' : 'smooth' });
    if (instant) {
      const stage = step.querySelector('.tour-stage');
      if (stage) transitionPanel(stage, index - current);
      reflect();
    }
    if (location.hash !== `#${step.id}`) history.replaceState(null, '', `#${step.id}`);
  };
  controls.hidden = false;
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  scene.addEventListener('change', () => go(scene.selectedIndex));
  window.addEventListener('scroll', reflect, { passive: true });
  new ResizeObserver(reflect).observe(root);
  reflect();
}

function apps(root: HTMLElement) {
  const strip = root.querySelector<HTMLElement>('[data-workspaces]');
  const stage = root.querySelector<HTMLElement>('.desktop-film');
  const launch = root.querySelector<HTMLAnchorElement>('[data-open-app]');
  if (!strip || !stage || !launch) return;
  const screens = [...stage.querySelectorAll<HTMLElement>('[data-screen-id]')];
  const buttons = [...strip.querySelectorAll('button')];
  const indicate = choices(strip, (id) => {
    const screen = screens.find((item) => item.dataset.screenId === id);
    const button = buttons.find((item) => item.value === id);
    if (!screen || !button?.dataset.target || id === stage.dataset.featured) return;
    stage.dataset.featured = id;
    launch.href = button.dataset.target;
    indicate(id);
    for (const item of screens) {
      item.inert = item !== screen;
      item.toggleAttribute('data-away', item !== screen);
    }
    const viewport = stage.querySelector('.tour-scroll');
    if (viewport) viewport.scrollLeft = 0;
    transitionPanel(screen);
  });
  indicate(stage.dataset.featured ?? 'slides', true);
}

function dashboard(root: HTMLElement) {
  const bars = root.querySelectorAll<HTMLElement>('.hb-bar');
  const values = root.querySelectorAll<HTMLElement>('.hb-figure .cz-stat-value');
  const caption = root.querySelector<HTMLElement>('.hb-chart .hb-faint');
  const title = root.querySelector<HTMLElement>('.hb-chart .hb-card-head span');
  const data = {
    week: ['week', ['$48,210', '1,284', '36', '2.4%'], [42, 51, 47, 58, 63, 55, 68, 72, 66, 79, 84, 91]],
    month: ['month', ['$186,420', '1,795', '124', '2.1%'], [49, 38, 67, 48, 76, 70, 58, 85, 68, 91, 76, 85]],
    year: ['year', ['$1,936,580', '5,327', '408', '1.8%'], [22, 37, 32, 41, 55, 46, 58, 54, 62, 78, 69, 95]],
  } as const;
  root.querySelector('.hb-head')?.addEventListener('change', (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement) || !caption || !title) return;
    const [period, numbers, heights] = data[field.value as keyof typeof data];
    title.textContent = `Revenue by ${period}`;
    caption.textContent = `${numbers[0]} this ${period}`;
    values.forEach((value, i) => void roll(value, numbers[i] ?? ''));
    bars.forEach((bar, i) => {
      bar.style.transitionDelay = calm(bar) || byKeyboard() ? '0ms' : `${i * 15}ms`;
      bar.style.setProperty('--v', String(heights[i]));
    });
  });
}

export function tour(): void {
  const root = document.querySelector<HTMLElement>('[data-tour]');
  if (!root) return;
  navigate(root);
  apps(root);
  dashboard(root);
  const mail = root.querySelector<HTMLElement>('.mail');
  if (mail) mailDemo(mail);
  for (const frame of root.querySelectorAll<HTMLIFrameElement>('[data-tour-frame]')) syncAppearance(frame);
  root.querySelector('[data-swap]')?.addEventListener('click', () => {
    for (const panel of root.querySelectorAll<HTMLElement>('.tour-pair [data-mode]')) {
      panel.dataset.mode = panel.dataset.mode === 'light' ? 'dark' : 'light';
      transitionPanel(panel);
    }
  });
  const term = root.querySelector<HTMLElement>('[data-film]');
  const cli = term ? cliFilm(term, () => 1) : null;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (calm(root) || byKeyboard()) continue;
      if (entry.target.contains(term)) void cli?.play();
      if (entry.boundingClientRect.top > innerHeight / 2)
        entry.target.animate({ translate: ['0 22px', '0 0'], opacity: [0.58, 1] }, springEasing(SPRING.smooth));
    }
  });
  for (const stage of root.querySelectorAll('.tour-stage')) observer.observe(stage);
  if (cli) {
    const stop = () => {
      if (calm(root)) cli.finish();
    };
    new MutationObserver(stop).observe(document.documentElement, { attributeFilter: ['data-motion'] });
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', stop);
  }
}
