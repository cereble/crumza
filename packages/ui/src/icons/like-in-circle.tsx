import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Like in circle. */
export function LikeInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="like-in-circle">
      <g data-part="left" opacity="0">
        <path
          data-fill="solid"
          d="M6.82 11.73c-.6 2.44-1.91 5.69-3.58 8.53l3.22-1.24 1.86 2.74c1.46-2.65 2.87-5.8 3.64-9.09Z"
        />
      </g>
      <g data-part="right" opacity="0">
        <path
          data-fill="solid"
          d="M17.18 11.73c.6 2.44 1.91 5.69 3.58 8.53l-3.22-1.24-1.86 2.74c-1.46-2.65-2.87-5.8-3.64-9.09Z"
        />
      </g>
      <g data-part="badge">
        <g data-part="seam" opacity="0">
          <path
            data-fill="cutout"
            stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M1.68 15.98a11.06 11.06 0 0 0 20.64 0"
          />
        </g>
        <circle data-fill="solid" fill="var(--cz-ani-cutout, var(--cz-page, Canvas))" cx="12" cy="12" r="9.66" />
        <g data-part="thumb">
          <path
            data-fill="hole"
            d="M9.42 12.57c0-1 .08-1.38.5-2.19l1.59-3.37c.75-1.61 3.07-.74 2.74 1.5l-.21 1.44c-.06.39.11.56.54.56h1.16c1.84 0 2.37.82 2.01 2.67l-.3 1.51c-.31 1.58-.96 2.02-2.67 2.02h-3.32c-1.54 0-2.04-.66-2.04-2.09Z"
          />
          <path data-fill="cutout" d="M6.21 11.48v3.89" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
