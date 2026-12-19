/** The shape of every docs page's content. Pages are data; layout.ts and render.ts draw them. */

/** One example: the HTML is drawn live as the preview and shown as code, beside the same thing in React. */
export interface Example {
  /** A short name, in sentence case: "Sizes", "With an icon". The first example of a page needs none. */
  readonly title?: string;
  /** One or two sentences on when to reach for it. HTML allowed (code, links). */
  readonly description?: string;
  /** Markup that renders the example. It is the preview and the HTML code, so it must stand on its own. */
  readonly html: string;
  /**
   * The HTML code to show and to give agents, when the preview needs the site's own wiring and the code must work as
   * written in a project, such as a toast button with the script that makes its stack. The preview stays `html`.
   */
  readonly code?: string;
  /**
   * The same example in React: a whole module, imports from './crumza/components/<name>' first, then one exported
   * function component named Example. Checked against the real components by scripts/check-snippets.ts.
   */
  readonly react: string;
  /** How the preview lays its contents out. `row` (the default) wraps them in a centred row. */
  readonly layout?: 'row' | 'column' | 'stack' | 'block';
}

/** A React prop, with the HTML attribute or class that does the same in plain HTML. */
export interface Prop {
  readonly name: string;
  /** Its HTML counterpart, such as data-variant, or an empty string when there is none. */
  readonly html?: string;
  /** The values it takes, in words or as code: "solid, soft, ghost". */
  readonly values: string;
  readonly fallback?: string;
  readonly description?: string;
}

export type ComponentGroup = 'Actions' | 'Forms' | 'Navigation' | 'Overlays' | 'Feedback' | 'Display';

export interface ComponentDoc {
  /** The page's address under /docs/components/. */
  readonly slug: string;
  /** As it appears in the nav and the title: "Segmented control". */
  readonly name: string;
  readonly group: ComponentGroup;
  /** One sentence: what it is for. It is the page's lede and its description for search engines. */
  readonly summary: string;
  /** The registry items `npx crumza add` takes for this page, the slug when omitted. */
  readonly items?: readonly string[];
  /** The first is the page's lead preview; the rest follow under Examples. */
  readonly examples: readonly Example[];
  /** The React props, each with its HTML counterpart. */
  readonly props?: readonly Prop[];
  /** Events and functions for plain HTML pages: "cz:select on the menu, with the chosen item". HTML allowed. */
  readonly html?: readonly string[];
  /** Keys and what they do, as written in the component's behaviour. */
  readonly keyboard?: readonly (readonly [keys: string, action: string])[];
  /** What it does for assistive technology, in short sentences. HTML allowed. */
  readonly accessibility?: readonly string[];
  /** Anything else worth knowing, as paragraphs of HTML. */
  readonly notes?: readonly string[];
  /**
   * What goes wrong when the component is written by hand, each with its fix in the same sentence: "A button with only
   * an icon and no <code>aria-label</code> has no name; give it one." Agents read these before they write code.
   */
  readonly mistakes?: readonly string[];
}

/** A guide: Introduction, Installation, Theming and the rest. */
export interface Guide {
  readonly slug: string;
  readonly title: string;
  /** Shorter label for the nav, when the title is long. */
  readonly nav?: string;
  /** One sentence for the lede and for search engines. */
  readonly summary: string;
  /** Sections, each with an h2 title (in the page's table of contents) and HTML. */
  readonly sections: readonly Section[];
  /** The React modules the guide shows, so scripts/check-snippets.ts compiles them against the real components. */
  readonly snippets?: readonly string[];
}

export interface Section {
  readonly title: string;
  readonly body: string;
}

/** The kind an icon is filed under: "Navigation and layout", "Food and lifestyle". */
export type IconGroup = string;

/** One design of an icon: menu, menu-2, menu-3. */
export interface IconDesign {
  /** Its name in the class and the keyframes: "menu-2" is cz-ani-menu-2. */
  readonly id: string;
  /** As it reads on the page: "Menu 2". */
  readonly label: string;
  /** One sentence: what moves when it plays. */
  readonly motion: string;
}

export interface IconDoc {
  /** The page's address under /docs/icons/. */
  readonly slug: string;
  /** As it appears in the nav and the title: "Arrow left". */
  readonly name: string;
  readonly group: IconGroup;
  /** One sentence: what it stands for. It is the page's lede and its description for search engines. */
  readonly summary: string;
  /** The words the search finds it by. */
  readonly tags: readonly string[];
  /** The first is the icon's own design; the rest follow it, two and three. */
  readonly designs: readonly IconDesign[];
  /** Anything else worth knowing, as paragraphs of HTML. */
  readonly notes?: readonly string[];
}
