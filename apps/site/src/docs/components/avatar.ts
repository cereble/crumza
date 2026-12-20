import type { ComponentDoc } from '../types.ts';

export const avatar: ComponentDoc = {
  slug: 'avatar',
  name: 'Avatar',
  group: 'Display',
  summary:
    'A person or a team: a rounded square with a photo or initials, never a circle. In a group the faces spread apart under the pointer, and one tooltip names each.',
  examples: [
    {
      html: `
<span class="cz-avatar" role="img" aria-label="Asha Rao">AR</span>
<span class="cz-avatar" data-tone="info" role="img" aria-label="Mira Kale">MK</span>
<span class="cz-avatar" data-tone="warning" role="img" aria-label="Jon Silva">JS</span>`,
      react: `
import { Avatar } from './crumza/components/avatar';

export function Example() {
  return (
    <>
      <Avatar name="Asha Rao" />
      <Avatar name="Mira Kale" data-tone="info" />
      <Avatar name="Jon Silva" data-tone="warning" />
    </>
  );
}`,
    },
    {
      title: 'Sizes',
      description: 'Extra small is 20 px and keeps one initial; small is 24 px, medium 32 px and large 40 px.',
      html: `
<span class="cz-avatar" data-size="xs" role="img" aria-label="Asha Rao">A</span>
<span class="cz-avatar" data-size="sm" role="img" aria-label="Asha Rao">AR</span>
<span class="cz-avatar" role="img" aria-label="Asha Rao">AR</span>
<span class="cz-avatar" data-size="lg" role="img" aria-label="Asha Rao">AR</span>`,
      react: `
import { Avatar } from './crumza/components/avatar';

export function Example() {
  return (
    <>
      <Avatar size="xs" name="Asha Rao" />
      <Avatar size="sm" name="Asha Rao" />
      <Avatar name="Asha Rao" />
      <Avatar size="lg" name="Asha Rao" />
    </>
  );
}`,
    },
    {
      title: 'Group',
      description:
        'Under the pointer the faces spread apart and the one in hand lifts, while one tooltip glides from face to face. In plain HTML, give each face its words in <code>data-tip</code>; the stylesheet gives each its place in the spread.',
      html: `
<div class="cz-avatar-group" data-tips>
  <span class="cz-avatar" role="img" aria-label="Asha Rao" data-tip="Asha Rao">AR</span>
  <span class="cz-avatar" data-tone="info" role="img" aria-label="Mira Kale" data-tip="Mira Kale">MK</span>
  <span class="cz-avatar" data-tone="warning" role="img" aria-label="Jon Silva" data-tip="Jon Silva">JS</span>
  <span class="cz-avatar" data-tone="success" role="img" aria-label="Dev Iyer" data-tip="Dev Iyer">DI</span>
  <span class="cz-avatar" data-tone="neutral" role="img" aria-label="4 more" data-tip="4 more">+4</span>
</div>`,
      react: `
import { Avatar, AvatarGroup } from './crumza/components/avatar';

export function Example() {
  return (
    <AvatarGroup>
      <Avatar name="Asha Rao" />
      <Avatar name="Mira Kale" data-tone="info" />
      <Avatar name="Jon Silva" data-tone="warning" />
      <Avatar name="Dev Iyer" data-tone="success" />
      <Avatar name="4 more" data-tone="neutral">
        +4
      </Avatar>
    </AvatarGroup>
  );
}`,
    },
  ],
  props: [
    { name: 'size', html: 'data-size', values: 'xs (20 px), sm (24 px), md (32 px), lg (40 px)', fallback: 'md' },
    {
      name: 'name',
      html: 'aria-label',
      values: 'Text',
      description:
        'Who it is: read out, and drawn as initials when there is no photo. In HTML, write the initials inside.',
    },
    {
      name: 'src',
      html: '&lt;img&gt;',
      values: 'A URL',
      description:
        'A photo of the person or team. In HTML, put an <code>&lt;img&gt;</code> with an empty <code>alt</code> inside.',
    },
    {
      name: 'presence',
      html: 'data-presence',
      values: 'true, false',
      fallback: 'false',
      description: 'A dot that breathes while they are online.',
    },
    {
      name: 'children',
      html: '',
      values: 'Text, such as +4',
      description: 'Takes the place of the photo and the initials.',
    },
  ],
  html: [
    'Avatars have no behaviour of their own. Give each one <code>role="img"</code> and the name in <code>aria-label</code>, with the initials or the photo inside.',
    "A group's tooltip comes from the tooltip behaviour, which wires every <code>[data-tips]</code>; <code>npx crumza add avatar</code> brings it along. Each face takes its words from <code>data-tip</code>. Its place in the spread comes from the stylesheet, by its place in the group; an inline <code>--cz-index</code>, counting from 0, still wins.",
  ],
  accessibility: [
    'Each avatar is <code>role="img"</code>, named by <code>aria-label</code>, which React takes from <code>name</code>. A photo inside has an empty <code>alt</code>, so the name is read once.',
    "Avatars take no focus, so a group's tooltip shows on hover only; every name is in its <code>aria-label</code> already, so the tooltip is never read as a second name.",
    'The presence dot is drawn in CSS and is not announced. Where it matters, say who is online in words.',
  ],
  notes: [
    'Initials sit on a soft tone, primary by default, and <code>data-tone</code> picks another. From a name, React draws the first letters of its first and last words; extra small keeps one.',
    'The presence dot stops breathing under reduced motion.',
    "In React, <code>Avatar</code> is a server component, with no <code>'use client'</code>, so a standalone avatar sends no script. <code>AvatarGroup</code> is a small client part of its own, for the tooltip; each face's place comes from the stylesheet and its tooltip from its name.",
  ],
};
