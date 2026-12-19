import { DEFINITION, GITHUB, NAME, NPM, ONE_LINER, url, VERSION } from './site.ts';

export interface HeadOptions {
  /** The page's path, such as `/` or `/about/`. */
  readonly path: string;
  /** The page's own title, without the brand; the home page passes none. */
  readonly title?: string;
  readonly description?: string;
  /** Breadcrumb trail for pages below the home page, as name and path pairs. */
  readonly crumbs?: readonly (readonly [string, string])[];
  /** A page engines should not file, such as the 404: it names no canonical address, so it never stands for one. */
  readonly noindex?: boolean;
  /** The address of the page's Markdown copy, for coding agents, when it has one. */
  readonly markdown?: string;
}

const HOME_TITLE = `${NAME} | Motion design system for web, desktop and mobile`;

const attr = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** JSON-LD, with "<" escaped so a string can never close the script early. */
const ld = (graph: object): string =>
  `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`;

// WebSite on every page; the organisation, the software and its source on the home page only.
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: NAME,
  alternateName: ['crumza', 'crumza.com'],
  url: url('/'),
  description: ONE_LINER,
};
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': url('/#org'),
  name: NAME,
  url: url('/'),
  logo: url('/logo.png'),
  description: ONE_LINER,
  foundingDate: '2026',
  sameAs: [GITHUB, NPM],
};
const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': url('/#software'),
  name: NAME,
  alternateName: 'crumza',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS, Linux, Windows',
  description: DEFINITION,
  url: url('/'),
  softwareVersion: VERSION,
  license: 'https://opensource.org/licenses/MIT',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  installUrl: NPM,
  downloadUrl: NPM,
  softwareHelp: { '@type': 'CreativeWork', url: url('/docs/') },
  sameAs: [GITHUB, NPM],
};
const source = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: 'crumza',
  codeRepository: GITHUB,
  programmingLanguage: ['TypeScript', 'CSS'],
  runtimePlatform: 'Node.js',
  license: 'https://opensource.org/licenses/MIT',
  url: NPM,
  targetProduct: { '@id': url('/#software') },
};

/** Everything in <head>: what the page is, how it shows when shared, and how engines file it. */
export function head(options: HeadOptions): string {
  const { path, title, description = ONE_LINER, crumbs, noindex = false, markdown } = options;
  const full = title ? `${title} | ${NAME}` : HOME_TITLE;
  const canonical = url(path);
  const graphs: object[] = [website];
  if (path === '/') graphs.push(organization, software, source);
  if (crumbs) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, at], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(at) })),
    });
  }
  const image = url('/og.jpg');
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    `<title>${attr(full)}</title>`,
    `<meta name="description" content="${attr(description)}">`,
    noindex ? '' : `<link rel="canonical" href="${canonical}">`,
    markdown ? `<link rel="alternate" type="text/markdown" href="${markdown}">` : '',
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}">`,
    '<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">',
    '<meta name="theme-color" content="#101114" media="(prefers-color-scheme: dark)">',
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    `<meta property="og:site_name" content="${NAME}">`,
    `<meta property="og:title" content="${attr(full)}">`,
    `<meta property="og:description" content="${attr(description)}">`,
    '<meta property="og:type" content="website">',
    noindex ? '' : `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${attr(`${NAME} | Motion that feels natural`)}">`,
    `<meta property="og:image" content="${url('/og-square.jpg')}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="1200">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${attr(full)}">`,
    `<meta name="twitter:description" content="${attr(description)}">`,
    `<meta name="twitter:image" content="${image}">`,
    ...graphs.map(ld),
  ]
    .filter(Boolean)
    .join('\n');
}
