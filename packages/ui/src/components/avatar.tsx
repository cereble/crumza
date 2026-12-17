'use client';

import {
  Children,
  type ComponentProps,
  type CSSProperties,
  createContext,
  isValidElement,
  type ReactElement,
  use,
  useEffect,
  useRef,
} from 'react';
import { tooltips } from '../lib/motion/tooltips.ts';
import { cx, useMergedRef } from '../lib/react.ts';

/** An avatar's place in its group, which sets how far it moves when the group spreads. */
const GroupPlace = createContext<number | null>(null);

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
  return `${first}${last}`.toLocaleUpperCase();
}

/**
 * A person or a team: a rounded square with a photo or initials, never a circle. Children, such as `+4`, take the
 * place of both.
 */
export function Avatar({
  size,
  src,
  name,
  presence = false,
  className,
  style,
  children,
  'aria-label': ariaLabel,
  ...props
}: AvatarProps): ReactElement {
  const place = use(GroupPlace);
  const label = name ?? ariaLabel;
  return (
    <span
      role="img"
      {...props}
      className={cx('cz-avatar', className)}
      data-size={size}
      data-presence={presence ? '' : undefined}
      data-tip={place === null ? undefined : label}
      aria-label={label}
      style={place === null ? style : ({ ...style, '--cz-index': place } as CSSProperties)}
    >
      {children ?? (src ? <img src={src} alt="" /> : name ? initials(name, size) : null)}
    </span>
  );
}

export interface AvatarGroupProps extends ComponentProps<'div'> {}

/** Avatars side by side. Under the pointer they spread apart and the face in hand lifts; one tooltip names each. */
export function AvatarGroup({ className, children, ref, ...props }: AvatarGroupProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);

  useEffect(() => {
    const group = own.current;
    if (!group) return;
    const tips = tooltips(group);
    return () => tips.destroy();
  }, []);

  return (
    <div {...props} ref={merged} className={cx('cz-avatar-group', className)} data-tips="">
      {/* Places count the faces only, so a face left out by a condition leaves no gap in the spread. */}
      {Children.toArray(children).map((child, place) => (
        <GroupPlace key={isValidElement(child) ? child.key : place} value={place}>
          {child}
        </GroupPlace>
      ))}
    </div>
  );
}
