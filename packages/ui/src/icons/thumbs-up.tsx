import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbs up. */
export function ThumbsUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up">
      <g data-part="wrist">
        <g data-part="thumb">
          <path
            data-fill="solid"
            d="M6.53 10.25c2.78-2.16 3.7-3.76 4.4-6.39.39-1.48 1.45-1.87 2.64-1.04 1.78 1.24 1.17 4.28-.09 7.66l-1.54 4.88H6.53Z"
          />
        </g>
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M13.07 10.03h4.81c2.79 0 4.14 1.09 3.58 3.91l-.73 3.63c-.55 2.74-1.57 3.37-5.13 3.37h-3.83c-2.12 0-3.62-.64-5.21-1.66v-8.33"
        />
        <g data-part="heart" opacity="0">
          <path
            data-fill="hole"
            d="M14.03 18.14c-.91-.55-3.12-2.06-3.12-3.56 0-1.67 1.77-2.29 3.12-.65 1.35-1.64 3.12-1.02 3.12.65 0 1.5-2.21 3.01-3.12 3.56Z"
          />
        </g>
        <g data-part="cuff">
          <path
            data-fill="knockout"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M4.57 9.25c1.76 0 2.41.46 2.41 2.29v7.65c0 1.83-.65 2.29-2.41 2.29s-2.41-.46-2.41-2.29v-7.65c0-1.83.65-2.29 2.41-2.29Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
