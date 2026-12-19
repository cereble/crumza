import { svg } from '../docs/icons.ts';

export interface Chapter {
  /** The section's id, also the prefix of its title's id. */
  readonly id: string;
  /** The title, at the headline size. HTML allowed, such as a line break. */
  readonly title: string;
  /** One or two sentences beside the title. */
  readonly lede: string;
  readonly href: string;
  readonly link: string;
  /** The stage below, as wide as the page. */
  readonly stage: string;
  /** Extra attributes for the section, such as a data hook. */
  readonly attributes?: string;
}

/**
 * A chapter of the home page below the hero: its title beside a short lede and a link, then a stage as wide as the
 * page. Every chapter shares this frame, so the page keeps one rhythm while each stage shows its own thing.
 */
export const chapter = ({ id, title, lede, href, link, stage, attributes = '' }: Chapter): string =>
  `<section class="chapter wrap" id="${id}" aria-labelledby="${id}-title"${attributes ? ` ${attributes}` : ''}>
  <div class="chapter-head">
    <h2 class="display" id="${id}-title">${title}</h2>
    <div class="chapter-lede">
      <p>${lede}</p>
      <a class="more" href="${href}">${link}${svg('arrow')}</a>
    </div>
  </div>
  ${stage}
</section>`;
