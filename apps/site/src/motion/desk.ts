import { byKeyboard, calm, SPRING, springEasing, transitionPanel } from '../crumza/lib/motion';
import { choices } from './choices';

// A frame may be lazy loaded after a theme or motion change.
export function syncAppearance(frame: HTMLIFrameElement): void {
  const sync = () => {
    const child = frame.contentDocument?.documentElement;
    if (!child) return;
    const root = document.documentElement;
    for (const name of ['data-mode', 'data-motion', 'data-cz-corners', 'data-look-name']) {
      if (root.hasAttribute(name)) child.setAttribute(name, root.getAttribute(name) ?? '');
      else child.removeAttribute(name);
    }
    child.style.setProperty('--cz-brand-primary', getComputedStyle(root).getPropertyValue('--cz-brand-primary'));
  };
  new MutationObserver(sync).observe(document.documentElement, {
    attributeFilter: ['data-mode', 'data-motion', 'data-cz-corners', 'data-look-name'],
  });
  frame.addEventListener('load', sync);
  sync();
}

export function desk(): void {
  const host = document.querySelector<HTMLElement>('[data-desk]');
  const select = host?.querySelector('select');
  const hint = host?.querySelector<HTMLElement>('.desk-hint');
  const command = host?.querySelector<HTMLElement>('code');
  const open = host?.querySelector<HTMLAnchorElement>('[data-open-demo]');
  const frame = host?.querySelector<HTMLIFrameElement>('iframe');
  const zoom = host?.querySelector<HTMLButtonElement>('[data-zoom]');
  const stage = host?.querySelector<HTMLElement>('.desk-stage');
  const picker = host?.querySelector<HTMLElement>('[data-workspaces]');
  if (!select || !hint || !command || !open || !frame || !stage || !zoom || !picker) return;
  const buttons = [...picker.querySelectorAll('button')];
  const indicate = choices(picker, (app) => {
    if (app === select.selectedOptions[0]?.dataset.app) return;
    const match = [...select.options].find((o) => o.dataset.app === app);
    if (match) location.hash = match.value;
  });
  let step = 0;
  let current = -1;
  const highlight = () => {
    const child = frame.contentDocument;
    if (!child) return;
    child.documentElement.dataset.demo = select.value;
    const targets: Record<string, string> = {
      'activity-bar': '.cz-activitybar',
      split: '.cz-split-handle',
      'doc-tabs': '.cz-doctabs',
      'color-picker': '.cz-color-field',
      scrub: '.cz-scrub',
      findbar: '[data-open-find]',
      spreadsheet: '.cz-spreadsheet tbody tr:first-child',
      sortable: '.sl-thumb[aria-selected="true"]',
    };
    const target = child.querySelector(targets[select.value] ?? `.cz-${select.value}`);
    if (!target) return;
    // Keep the chosen control within its own scroller without pulling the page down to the iframe.
    const panel = target.closest('.cz-ribbon-panel, .cz-inspector');
    if (panel) {
      const rect = target.getBoundingClientRect();
      const edge = panel.getBoundingClientRect();
      if (rect.right > edge.right || rect.left < edge.left) panel.scrollLeft += rect.left - edge.left - 12;
      if (rect.bottom > edge.bottom || rect.top < edge.top) panel.scrollTop += rect.top - edge.top - 52;
    }
    if (byKeyboard() || calm(stage)) return;
    const color = getComputedStyle(target).backgroundColor;
    target.animate(
      { backgroundColor: [color, 'var(--cz-primary-4)', color] },
      { duration: 680, easing: 'ease-in-out' },
    );
  };
  const fit = () => {
    const narrow = stage.clientWidth <= 1080;
    zoom.hidden = !narrow;
    const large = narrow && zoom.getAttribute('aria-pressed') === 'true';
    const height = Math.max(490, Math.min(900, innerHeight - 295));
    frame.style.width = `${large ? 1180 : stage.clientWidth}px`;
    frame.style.height = `${height}px`;
    stage.style.height = `${height}px`;
    if (!large) stage.scrollLeft = 0;
    stage.toggleAttribute('data-enlarged', large);
  };
  zoom.addEventListener('click', () => {
    const large = zoom.getAttribute('aria-pressed') === 'true';
    zoom.setAttribute('aria-pressed', String(!large));
    zoom.textContent = large ? 'Full layout' : 'Fit width';
    fit();
  });
  new ResizeObserver(fit).observe(stage);
  window.addEventListener('resize', fit);
  syncAppearance(frame);
  frame.addEventListener('load', () => {
    transitionPanel(stage, step);
    highlight();
  });
  let loaded = '';
  const render = () => {
    const option = [...select.options].find((o) => o.value === location.hash.slice(1)) ?? select.options[0];
    if (!option) return;
    const app = option.dataset.app ?? 'editor';
    const index = buttons.findIndex((button) => button.value === app);
    step = current < 0 ? 0 : index - current;
    indicate(app, current < 0);
    if (current >= 0) {
      transitionPanel(hint, step || 1);
      if (!byKeyboard() && !calm(command))
        command.animate({ opacity: [0, 1], translate: ['0 7px', '0 0'] }, springEasing(SPRING.snappy));
    }
    current = index;
    stage.parentElement?.setAttribute('data-app', app);
    select.value = option.value;
    if (stage.clientWidth < 800) {
      const wide = option.value === 'split' || option.value === 'titlebar';
      zoom.setAttribute('aria-pressed', String(wide));
      zoom.textContent = wide ? 'Fit width' : 'Full layout';
      fit();
    }
    command.textContent = `npx crumza add ${option.value}`;
    command.closest('button')?.setAttribute('aria-label', `Copy ${command.textContent}`);
    hint.textContent = option.dataset.hint ?? '';
    frame.title = `${option.label} demo`;
    open.href = `/showcase/desktop/${option.dataset.app}.html`;
    if (loaded !== open.href) {
      // The outer page already records the component choice in the URL.
      // Keep one Back step per choice, even when the demo changes apps.
      if (loaded && frame.contentWindow) frame.contentWindow.location.replace(open.href);
      else frame.src = open.href;
      loaded = open.href;
      stage.scrollLeft = 0;
    } else highlight();
  };
  select.addEventListener('change', () => {
    location.hash = select.value;
  });
  window.addEventListener('hashchange', render);
  fit();
  render();
}
