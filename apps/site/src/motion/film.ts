import { calm } from '../crumza/lib/motion/env';
import { SPRING, springEasing } from '../crumza/lib/motion/spring';

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export interface CliFilm {
  /** Types the command and lands the files, from an empty terminal. */
  play(): Promise<void>;
  /** Stops wherever it is and shows the finished frame. */
  finish(): void;
}

/**
 * The terminal on the board: the command types itself, then each file the CLI writes flies from the terminal into the
 * tree on an arc and lands with a small overshoot, and the summary prints. The markup is the finished frame, so
 * without script, or under reduced motion, it simply shows that. `scale` is how large the board is drawn, since the
 * files travel in the board's own units.
 */
export function cliFilm(root: HTMLElement, scale: () => number): CliFilm | null {
  const typed = root.querySelector<HTMLElement>('[data-typed]');
  const out = root.querySelector<HTMLElement>('[data-out]');
  const files = [...root.querySelectorAll<HTMLElement>('.film-file')];
  if (!typed || !out) return null;
  const command = typed.dataset.typed ?? '';
  const land = springEasing(SPRING.lively).easing;
  let run = 0;

  const finish = (): void => {
    run++;
    for (const file of files) for (const animation of file.getAnimations()) animation.cancel();
    for (const file of files) file.style.opacity = '';
    typed.textContent = command;
    out.style.opacity = '';
    root.setAttribute('data-done', '');
  };

  const play = async (): Promise<void> => {
    if (calm()) return;
    const mine = ++run;
    root.removeAttribute('data-done');
    for (const file of files) for (const animation of file.getAnimations()) animation.cancel();
    typed.textContent = '';
    out.style.opacity = '0';
    for (const file of files) file.style.opacity = '0';
    await wait(450);
    for (const [i, letter] of [...command].entries()) {
      if (mine !== run) return;
      typed.textContent += letter;
      // A human rhythm: a pause after each word, quicker inside it.
      await wait(letter === ' ' ? 130 : 42 + ((i * 37) % 5) * 9);
    }
    await wait(320);
    if (mine !== run) return;
    const from = typed.getBoundingClientRect();
    const k = scale() || 1;
    files.forEach((file, i) => {
      const to = file.getBoundingClientRect();
      const dx = (from.left + from.width * 0.6 - to.left) / k;
      const dy = (from.top - to.top) / k;
      file.style.opacity = '';
      file.animate(
        [
          { translate: `${dx}px ${dy}px`, scale: 0.4, opacity: 0, easing: 'cubic-bezier(0.3, 0, 0.6, 1)' },
          { translate: `${dx * 0.42}px ${dy * 0.42 - 48}px`, scale: 0.85, opacity: 1, offset: 0.42, easing: land },
          { translate: '0 0', scale: 1, opacity: 1 },
        ],
        { duration: 820, delay: i * 70, fill: 'backwards' },
      );
    });
    await wait(files.length * 70 + 700);
    if (mine !== run) return;
    out.style.opacity = '';
    out.animate({ opacity: [0, 1], translate: ['0 6px', '0 0'] }, { duration: 360, easing: 'ease-out' });
    root.setAttribute('data-done', '');
  };

  root.setAttribute('data-done', '');
  return { play, finish };
}
