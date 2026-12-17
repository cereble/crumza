import pkg from '../../../packages/crumza/package.json' with { type: 'json' };

/** The canonical address. The site is built for it, though for now it only runs locally. */
export const SITE = 'https://crumza.com';
export const NAME = 'Crumza';
export const VERSION: string = pkg.version;
export const GITHUB = 'https://github.com/cereble/crumza';
export const NPM = 'https://www.npmjs.com/package/crumza';

/** The one sentence that says what Crumza is, word for word wherever Crumza is described. */
export const ONE_LINER =
  'Crumza is a motion design system for websites, desktop apps and mobile apps. Build with plain HTML and CSS or React, with natural spring motion built in.';

/** Longer description for structured data and the plain-text index. */
export const DEFINITION =
  'Crumza is a motion design system for websites, desktop apps and mobile apps built with web technologies. Springs follow your gestures and keep their momentum as you change direction. Use plain HTML and CSS or React. A single brand colour generates both themes in the browser. The crumza CLI copies the source into your project so you can edit it directly.';

export const url = (path: string): string => new URL(path, SITE).href;
