import pkg from '../../../packages/crumza/package.json' with { type: 'json' };

/** The canonical address. The site is built for it, though for now it only runs locally. */
export const SITE = 'https://crumza.com';
export const NAME = 'Crumza';
export const VERSION: string = pkg.version;
export const GITHUB = 'https://github.com/cereble/crumza';
export const NPM = 'https://www.npmjs.com/package/crumza';

/** The one sentence that says what Crumza is, word for word wherever Crumza is described. */
export const ONE_LINER =
  'Crumza turns one brand colour into a complete, accessible interface, with components for React and plain HTML that its CLI copies into your project.';

/** The definition, for the first hundred words of the home page and the about page. */
export const DEFINITION =
  'Crumza is a component kit for every screen: web apps, websites, phone apps and desktop apps, in React and plain HTML, every part moving on real springs. Use it in plain black and white, or set one brand colour and every colour follows, live, in light and dark mode. The crumza CLI copies each component into your project as source you own, the way shadcn/ui does.';

export const url = (path: string): string => new URL(path, SITE).href;
