import type { ComponentDoc } from '../types.ts';

export const link: ComponentDoc = {
  slug: 'link',
  name: 'Link',
  group: 'Actions',
  summary: 'Goes somewhere. On hover its underline sweeps in from the start and leaves toward the end.',
  examples: [
    {
      html: `
<p>Read the <a class="cz-link" href="#link-pricing">pricing guide</a> before you change plans, or <a class="cz-link" href="#link-contact">talk to us</a>.</p>`,
      react: `
import { Link } from './crumza/components/link';

export function Example() {
  return (
    <p>
      Read the <Link href="#link-pricing">pricing guide</Link> before you change plans, or{' '}
      <Link href="#link-contact">talk to us</Link>.
    </p>
  );
}`,
    },
    {
      title: 'Neutral',
      description:
        'A link takes the colour of its tone, primary by default. <code>data-tone="neutral"</code> draws it in the text colour, for quiet places such as a footer.',
      html: `
<p>Questions about your bill? Read the <a class="cz-link" data-tone="neutral" href="#link-billing">billing guide</a> or <a class="cz-link" data-tone="neutral" href="#link-support">write to us</a>.</p>`,
      react: `
import { Link } from './crumza/components/link';

export function Example() {
  return (
    <p>
      Questions about your bill? Read the{' '}
      <Link href="#link-billing" data-tone="neutral">
        billing guide
      </Link>{' '}
      or{' '}
      <Link href="#link-support" data-tone="neutral">
        write to us
      </Link>
      .
    </p>
  );
}`,
    },
  ],
  props: [
    {
      name: 'render',
      html: '',
      values: 'A component',
      fallback: 'a',
      description: "Your router's link component, drawn in place of the anchor.",
    },
  ],
  keyboard: [
    ['Enter', 'Follows the link.'],
    ['Tab', 'Moves focus to the next link or control; focus draws the underline as hover does, over a light wash.'],
  ],
  accessibility: [
    'A native <code>&lt;a&gt;</code>: with an <code>href</code> it takes focus and is announced as a link.',
    'At rest a faint line runs under it, so it reads as a link by more than its colour.',
  ],
  notes: [
    'With a router, pass its link component as <code>render</code>. It gets every prop, <code>href</code> included, and the class that draws the underline.',
    'The underline follows the page\'s direction: under <code>dir="rtl"</code> it sweeps in from the right and leaves toward the left.',
  ],
};
