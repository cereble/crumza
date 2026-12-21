import { play, stop } from '../crumza/icons/icon';
import { calm } from '../crumza/lib/motion';

/**
 * The showcase's five apps stand one below the other, each under its name. An app's icon plays once as its name
 * comes into view, the first as the page opens, and again whenever a pointer rests on the name.
 */
export function showcase(): void {
  const names = document.querySelectorAll<HTMLElement>('[data-show] .show-title');
  // In view means under the site's bar, which covers the top of the page, and well up from the bottom edge, where a
  // name is being read, not as its first pixel shows.
  const bar = Math.ceil(document.querySelector('.site-bar')?.getBoundingClientRect().height ?? 0);
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Engines differ on whether a sliver of overlap counts as intersecting, so the share on show is read itself.
        if (entry.intersectionRatio < 0.9) continue;
        seen.unobserve(entry.target);
        const icon = entry.target.querySelector('.cz-ani');
        if (!icon || calm(icon)) continue;
        play(icon);
        // Let go once it has run, so the small strokes are drawn sharp again and a hover can play it afresh.
        void Promise.allSettled(icon.getAnimations({ subtree: true }).map((track) => track.finished)).then(() =>
          stop(icon),
        );
      }
    },
    { rootMargin: `-${bar}px 0px -20% 0px`, threshold: 0.9 },
  );
  for (const name of names) seen.observe(name);
}
