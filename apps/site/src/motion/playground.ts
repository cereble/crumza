import { byKeyboard, calm, SPRING, Spring, type SpringName } from '../crumza/lib/motion';
import { examples } from './examples';

export function playground(): void {
  examples();
  const download = document.querySelector<HTMLButtonElement>('[data-export]');
  let reset: number | undefined;
  download?.addEventListener('click', () => {
    const root = document.documentElement;
    const styles = getComputedStyle(root);
    const tokens = ['primary', 'primary-dark', 'paper', 'paper-dark', 'ink', 'ink-dark'].map((key) => {
      const token = `--cz-brand-${key}`;
      return `  ${token}: ${styles.getPropertyValue(token).trim() || 'initial'};`;
    });
    const css = `/* Crumza. Load after crumza.css and set data-cz-corners="${root.dataset.czCorners}" on <html>. */\n:root {\n${tokens.join('\n')}\n}\n`;
    const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'theme.css';
    link.click();
    // This file is already in memory. Keep the label still and acknowledge the save in place.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    window.clearTimeout(reset);
    download.setAttribute('data-exported', '');
    const status = document.querySelector('[data-download-status]');
    status?.replaceChildren('Theme exported as theme.css');
    reset = window.setTimeout(() => {
      download.removeAttribute('data-exported');
      status?.replaceChildren();
    }, 1500);
  });
  for (const lab of document.querySelectorAll<HTMLElement>('[data-lab]')) {
    const panel = lab.querySelector<HTMLElement>('.lab-track i');
    const launch = lab.querySelector('button');
    const values = lab.querySelector('output');
    if (!panel || !launch || !values) continue;
    const spring = new Spring(0, {
      precision: 0.0001,
      onUpdate: (value) => {
        panel.style.setProperty('--position', String(value));
      },
    });
    const choose = () => {
      const key = lab.querySelector<HTMLInputElement>('input:checked')?.value as SpringName;
      spring.config = SPRING[key];
      const { stiffness, damping } = spring.config;
      values.value = `Stiffness ${stiffness}  /  Damping ${damping}`;
    };
    const fire = () => {
      const to = spring.target === 0 ? 1 : 0;
      launch.toggleAttribute('data-back', !!to);
      if (byKeyboard() || calm(lab)) spring.jump(to);
      else spring.to(to);
    };
    choose();
    lab.addEventListener('change', () => {
      choose();
      fire();
    });
    launch.addEventListener('click', fire);
  }
}
