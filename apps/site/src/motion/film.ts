import { calm } from '../crumza/lib/motion/env';
import { SPRING, springEasing } from '../crumza/lib/motion/spring';

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The film: the command types itself, then each file the CLI writes flies from the terminal into the tree on an arc
 * and lands with a small overshoot, and the summary prints. It plays when it comes into view, and again on request.
 * The page's own markup is the finished frame, so without script, or under reduced motion, it simply shows that.
 */
export function film(): void {
  const root = document.querySelector<HTMLElement>('[data-film]');
  if (!root) return;
  const typed = root.querySelector<HTMLElement>('[data-typed]');
  const out = root.querySelector<HTMLElement>('[data-out]');
  const files = [...root.querySelectorAll<HTMLElement>('.film-file')];
  const replay = root.querySelector<HTMLButtonElement>('[data-film-replay]');
  if (!typed || !out) return;
  const command = typed.dataset.typed ?? '';
  const land = springEasing(SPRING.lively).easing;
  let run = 0;

  const play = async (): Promise<void> => {
    if (calm()) return;
    const mine = ++run;
    root.removeAttribute('data-done');
    for (const file of files) for (const animation of file.getAnimations()) animation.cancel();
    typed.textContent = '';
    out.style.opacity = '0';
    for (const file of files) file.style.opacity = '0';
    await wait(500);
    for (const [i, letter] of [...command].entries()) {
      if (mine !== run) return;
      typed.textContent += letter;
      // A human rhythm: a pause after each word, quicker inside it.
      await wait(letter === ' ' ? 130 : 42 + ((i * 37) % 5) * 9);
    }
    await wait(320);
    if (mine !== run) return;
    const from = typed.getBoundingClientRect();
    files.forEach((file, i) => {
      const to = file.getBoundingClientRect();
      const dx = from.left + from.width * 0.6 - to.left;
      const dy = from.top - to.top;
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
  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      void play();
    },
    { threshold: 0.45 },
  ).observe(root);
  replay?.addEventListener('click', () => void play());
}
