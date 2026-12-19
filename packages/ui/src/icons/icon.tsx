import type { ComponentProps, CSSProperties, ReactElement } from 'react';
import { cx } from '../lib/cx.ts';

export interface IconProps extends ComponentProps<'svg'> {
  /**
   * What plays it: a hover of the icon or of the button, link or label around it, which also answers keyboard focus
   * and a press on touch screens; a loop; or none, for an icon only `playing` moves. Default: hover.
   */
  readonly trigger?: 'hover' | 'loop' | 'none';
  /** Plays it once from the start each time it turns true. */
  readonly playing?: boolean;
  /** Line uses strokes. Solid (also called fill) fills its shapes. Default: line. */
  readonly variant?: 'line' | 'solid' | 'fill';
  /** Width and height: a number of pixels, or any CSS length. Default: 24 px. */
  readonly size?: number | string;
}

/**
 * The drawing every animated icon shares: an SVG in the text's colour, hidden from assistive technology, since an
 * icon stands beside a label and never for one. Each icon passes its name and its parts; its motion is in its own
 * stylesheet.
 */
export function AnimatedIcon({
  icon,
  trigger = 'hover',
  playing,
  variant,
  size,
  className,
  style,
  children,
  ...props
}: IconProps & { readonly icon: string }): ReactElement {
  const sized =
    size === undefined
      ? style
      : ({ '--cz-ani-size': typeof size === 'number' ? `${size}px` : size, ...style } as CSSProperties);
  // A new drawing each time it turns true, so its tracks start from the beginning even after a hover or keyboard
  // focus has run them. A key needs no hook, so the icon stays a server component.
  return (
    <svg
      key={playing ? 'playing' : 'resting'}
      aria-hidden="true"
      focusable="false"
      {...props}
      className={cx('cz-ani', `cz-ani-${icon}`, className)}
      data-trigger={trigger === 'none' ? undefined : trigger}
      data-playing={playing ? '' : undefined}
      data-variant={variant === 'fill' || variant === 'solid' ? 'fill' : undefined}
      style={sized}
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}
