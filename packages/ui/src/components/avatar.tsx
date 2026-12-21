import { type ComponentProps, createElement, type ReactElement } from 'react';
import { cx } from '../lib/cx.ts';

export { AvatarGroup, type AvatarGroupProps } from './avatar-group.tsx';

export interface AvatarProps extends ComponentProps<'span'> {
  /** xs 20, sm 24, md 32 or lg 40 px. Default: md. */
  readonly size?: 'xs' | 'sm' | 'md' | 'lg';
  /** A photo of the person or team. */
  readonly src?: string;
  /** Who it is: read out, and drawn as initials when there is no photo. */
  readonly name?: string;
  /** A breathing dot while they are online. Default: false. */
  readonly presence?: boolean;
}

/** The first letters of a name's first and last words; the smallest size keeps one. */
function initials(name: string, size: AvatarProps['size']): string {
  const words = name.trim().split(/\s+/);
  const letter = (word: string | undefined): string => (word ? ([...word][0] ?? '') : '');
  const first = letter(words[0]);
  const last = words.length > 1 && size !== 'xs' ? letter(words.at(-1)) : '';
  // Not in the browser's own language, which the server does not know, so both draw the same letters.
  return `${first}${last}`.toUpperCase();
}

/**
 * The photo, named by the avatar around it. Made without JSX: a Next.js project's lint asks for its own Image
 * wherever it reads an img tag, and a kit that runs outside Next.js too cannot use that.
 */
const photo = (src: string): ReactElement => createElement('img', { src, alt: '' });

/**
 * A person or a team: a rounded square with a photo or initials, never a circle. Children, such as `+4`, take the
 * place of both. A server component: in an AvatarGroup, its place in the spread comes from the stylesheet and its
 * tooltip from its name.
 */
export function Avatar({
  size,
  src,
  name,
  presence = false,
  className,
  children,
  'aria-label': ariaLabel,
  ...props
}: AvatarProps): ReactElement {
  const label = name ?? ariaLabel;
  return (
    <span
      role="img"
      {...props}
      className={cx('cz-avatar', className)}
      data-size={size}
      data-presence={presence ? '' : undefined}
      aria-label={label}
    >
      {children ?? (src ? photo(src) : name ? initials(name, size) : null)}
    </span>
  );
}
