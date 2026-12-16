import { examples } from './examples';

/** The home page's playground: the three examples, and the colour studio's theme download. */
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
}
