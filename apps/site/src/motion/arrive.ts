/** Parts below the fold rise into place as they scroll in. Parts already on screen at load are left alone. */
export function arrive(): void {
  const parts = [...document.querySelectorAll<HTMLElement>('.band:not(.tones-band) > *, .prose > *, .site-foot')];
  const later = parts.filter((part) => part.getBoundingClientRect().top > innerHeight);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).setAttribute('data-in', '');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  later.forEach((part, i) => {
    part.setAttribute('data-arrive', '');
    part.style.setProperty('--arrive', String(i % 3));
    observer.observe(part);
  });
}
