/** Each category shares one stylesheet. The drawings remain legible while their motion loads. */
const sheets = new Set<string>();
export function ensureMotionSheet(url: string): void {
  if (!url || sheets.has(url)) return;
  sheets.add(url);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  link.addEventListener(
    'error',
    () => {
      sheets.delete(url);
      link.remove();
    },
    { once: true },
  );
  document.head.append(link);
}
export function loadIconMotion(root: Element, selector = '[data-motion-sheet]'): void {
  const load = (target: Element) => ensureMotionSheet(target.getAttribute('data-motion-sheet') ?? '');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          load(entry.target);
          observer.unobserve(entry.target);
        }
    },
    { rootMargin: '320px 0px' },
  );
  for (const item of root.querySelectorAll(selector)) observer.observe(item);
  const request = (event: Event) => {
    const target = event.target instanceof Element ? event.target.closest(selector) : null;
    if (target) load(target);
  };
  root.addEventListener('pointerover', request);
  root.addEventListener('focusin', request);
}
