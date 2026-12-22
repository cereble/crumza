import { styleValue } from '../reference.ts';
import type { ComponentDoc } from '../types.ts';

export const skeleton: ComponentDoc = {
  slug: 'skeleton',
  name: 'Skeleton',
  group: 'Feedback',
  summary:
    'Stands in for content while it loads: a tinted block, sized to what is coming, with a slow light passing over it.',
  examples: [
    {
      layout: 'stack',
      html: `
<div aria-hidden="true" style="display: flex; align-items: center; gap: 12px">
  <span class="cz-skeleton" style="width: 32px; height: 32px; border-radius: var(--cz-radius-md)"></span>
  <span style="display: grid; flex: 1; gap: 6px">
    <span class="cz-skeleton" style="width: 50%; height: 12px"></span>
    <span class="cz-skeleton" style="width: 85%; height: 12px"></span>
  </span>
</div>`,
      react: `
import { Skeleton } from './crumza/components/skeleton';

export function Example() {
  return (
    <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Skeleton style={{ width: 32, height: 32, borderRadius: 'var(--cz-radius-md)' }} />
      <span style={{ display: 'grid', flex: 1, gap: 6 }}>
        <Skeleton style={{ width: '50%', height: 12 }} />
        <Skeleton style={{ width: '85%', height: 12 }} />
      </span>
    </div>
  );
}`,
    },
    {
      title: 'In a card',
      description:
        'Placeholders take the shape of what is coming: here a picture, a title and a line of text in a <a href="/docs/components/card/">card</a>.',
      layout: 'stack',
      html: `
<div class="cz-card" aria-hidden="true">
  <span class="cz-skeleton" style="height: 120px"></span>
  <span class="cz-skeleton" style="width: 40%; height: 14px; margin-top: 8px"></span>
  <span class="cz-skeleton" style="width: 70%; height: 12px"></span>
</div>`,
      react: `
import { Card } from './crumza/components/card';
import { Skeleton } from './crumza/components/skeleton';

export function Example() {
  return (
    <Card aria-hidden="true">
      <Skeleton style={{ height: 120 }} />
      <Skeleton style={{ width: '40%', height: 14, marginTop: 8 }} />
      <Skeleton style={{ width: '70%', height: 12 }} />
    </Card>
  );
}`,
    },
  ],
  props: [
    {
      name: 'style',
      html: 'style',
      values: 'width, height, border-radius',
      description:
        'Sizes the block. It has no height of its own and fills the width it is given; set the radius to match what it stands in for.',
    },
  ],
  html: ['A skeleton is the stylesheet alone, with no script: <code>enhance()</code> has nothing to wire.'],
  accessibility: [
    'Placeholders carry no words. Where they stand in for words, hide them from assistive technology with <code>aria-hidden="true"</code>, as the examples do on the element that holds them.',
    'When the system asks for less motion, or the page or any part of it has <code>data-motion="reduce"</code>, the light stops and the block stays still.',
    'In forced colours the system replaces the tint, so each block draws a hairline instead.',
  ],
  notes: [
    'Render the placeholders while the data loads, and the content in their place once it arrives. The light goes with them: there is nothing to switch off.',
    `The light crosses the block every ${styleValue('core/tokens.css', '--cz-loop')}. The corners take the theme's small radius and corner shape; a stand-in for a 32 px avatar takes <code>var(--cz-radius-md)</code>, as the avatar does.`,
  ],
};
