/** Crumza's own primary, the Mochi green the whole default look comes from. */
export const DEFAULT_PRIMARY = '#66736c';

/** The project's brand file, written once by init and never again: from then on it is the project's own. */
export function themeCss(primary: string = DEFAULT_PRIMARY): string {
  return `/*
 * Your brand. Set one colour and every colour follows, live, in light and dark mode, each kept readable:
 * pages, fills, lines, text and the labels on solid fills. Change a value and the page follows.
 *
 * Only the primary is needed. Uncomment any other to set it; a colour just for dark mode goes in its -dark twin.
 * Brand one part of a page by setting these on that element instead of :root.
 *
 * Corners: data-cz-corners="rounded", "squircle" or "sharp" on <html> or any element.
 * Mode: data-mode="light" or "dark" on <html> or any element; without it, the system's.
 */
:root {
  --cz-brand-primary: ${primary};
  /* --cz-brand-secondary: ; */
  /* --cz-brand-accent: ; */
  /* --cz-brand-danger: ; */
  /* --cz-brand-warning: ; */
  /* --cz-brand-success: ; */
  /* --cz-brand-info: ; */
  /* --cz-brand-paper: ;  the page */
  /* --cz-brand-ink: ;  the text */
  /* --cz-brand-primary-dark: ; */
  /* --cz-font: "Inter", ui-sans-serif, system-ui, sans-serif; */
  /* --cz-font-display: ; */
  /* --cz-mono: ui-monospace, monospace; */
}
`;
}
