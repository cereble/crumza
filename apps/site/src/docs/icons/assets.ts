import { readFileSync } from 'node:fs';
import type { IconDoc } from '../types.ts';

// The icons as Crumza ships them, read from the registry's sources: the markup for plain HTML, which the pages show
// as the preview and as the HTML code, and the stylesheet, for how long a play lasts.
const source = new URL('../../../../../packages/ui/src/icons/', import.meta.url);
const read = (file: string): string => readFileSync(new URL(file, source), 'utf8');

const camel = (slug: string): string => slug.replace(/-(.)/g, (_, letter: string) => letter.toUpperCase());

/** The icon's React component: MenuIcon, ArrowLeftIcon. */
export const reactName = (doc: IconDoc): string =>
  `${camel(doc.slug).replace(/^./, (letter) => letter.toUpperCase())}Icon`;

/** The icon's markup string, for plain HTML: menuIcon, arrowLeftIcon. */
export const htmlName = (doc: IconDoc): string => `${camel(doc.slug)}Icon`;

/** Where an icon's files are imported from in a project, and where they live in the repository. */
export const importPath = (doc: IconDoc): string => `./crumza/icons/${doc.slug}`;
export const sourceFiles = (doc: IconDoc): string[] => ['css', 'tsx', 'ts'].map((ext) => `icons/${doc.slug}.${ext}`);

export interface Drawn {
  /** What plays it; null leaves the attribute out. Default: hover. */
  readonly trigger?: 'hover' | 'loop' | null;
  readonly variant?: 'fill';
  /** In pixels, when not the 24 it is by default. */
  readonly size?: number;
}

/** The icon's markup as a project writes it, with the attributes that say how it plays, looks and how big it is. */
export function iconSvg(doc: IconDoc, options: Drawn = {}): string {
  const { trigger = 'hover', variant, size } = options;
  const markup = new RegExp(`export const ${htmlName(doc)}: string = \`([\\s\\S]*?)\`;`).exec(
    read(`${doc.slug}.ts`),
  )?.[1];
  if (!markup) throw new Error(`No markup for ${doc.slug} in packages/ui/src/icons/${doc.slug}.ts`);
  const attributes = [
    trigger ? ` data-trigger="${trigger}"` : '',
    variant ? ` data-variant="${variant}"` : '',
    size ? ` style="--cz-ani-size: ${size}px"` : '',
  ].join('');
  return markup.replace(' data-trigger="hover"', attributes);
}

/** Small motion bundles follow the catalog sections and are shared by gallery and docs. */
export const iconSheet = (doc: IconDoc): string =>
  `/icons/motion/${doc.group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.css`;

/** How long one play lasts, in milliseconds, as the icon's stylesheet says. */
export function iconDuration(doc: IconDoc): number {
  const sheet = read(`${doc.slug}.css`);
  const span = new RegExp(`\\.cz-ani-${doc.slug}\\s*\\{\\s*--cz-ani-span:\\s*(\\d+)ms`).exec(sheet)?.[1];
  if (span) {
    const delays = [
      ...sheet.matchAll(new RegExp(`\\.cz-ani-${doc.slug}\\s+[^{}]+\\{[^}]*--cz-ani-lag:\\s*(\\d+)ms`, 'g')),
    ];
    return Number(span) + Math.max(0, ...delays.map((match) => Number(match[1])));
  }
  const found = new RegExp(`cz-ani-${doc.slug}-[a-z][\\w-]* calc\\((\\d+)ms`).exec(read(`${doc.slug}.css`))?.[1];
  if (!found) throw new Error(`No duration for ${doc.slug} in packages/ui/src/icons/${doc.slug}.css`);
  return Number(found);
}
