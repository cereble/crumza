import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cake slice. */
export function CakeSliceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake-slice">
      <g data-part="slice">
        <path
          data-fill="solid"
          d="M2.84 14.11c0-1.32.38-1.91 1.6-2.56l8.48-4.49c1.54-.82 2.29-.74 3.61-.07 3.04 1.53 4.63 3.95 4.63 7.23v3.19c0 2.87-1.01 3.93-4 3.93H6.84c-2.99 0-4-1.06-4-3.93Z"
        />
        <path data-fill="cutout" d="M3.84 12.99h16.32" />
        <g data-part="cream">
          <path
            data-fill="cutout"
            d="M4.01 17.15c2.31 0 2.07-.53 4.02-.53 1.93 0 2 .92 3.97.92 1.98 0 2.04-.92 3.97-.92 1.95 0 1.71.53 4.02.53"
          />
        </g>
        <g data-part="cherry">
          <path data-fill="hole" stroke="none" d="M4.28 6.6a4.35 4.35 0 1 1 8.7 0 4.35 4.35 0 1 1-8.7 0Z" />
          <g data-part="stem">
            <path d="M8.69 4.78c.22-1.84 1.39-2.8 3.19-2.74" />
          </g>
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M8.63 4.5c1.53-.23 2.54.7 2.43 2.16-.1 1.39-1.14 2.26-2.4 2.26s-2.32-.87-2.46-2.26c-.14-1.47.9-2.39 2.43-2.16Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
