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

/** Like. */
export function ThumbsUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up-2">
      <g data-part="wrist">
        <g data-part="cuff">
          <path
            data-fill="solid"
            d="M4 10.44c1.46 0 1.89.54 1.89 2.15v6.22c0 1.61-.43 2.15-1.89 2.15s-1.89-.54-1.89-2.15v-6.22c0-1.61.43-2.15 1.89-2.15Z"
          />
        </g>
        <g data-part="hand">
          <path
            data-fill="solid"
            d="M8.96 13.67c0-2.12.48-3.07 1.51-4.46 1.31-1.78 2.03-3.36 2.37-5.5.4-2.53 3.85-1.04 3.72 1.96-.04.93-.31 1.75-.65 2.61-.26.66-.05.93.69.93h1.56c2.78 0 4.03 1.55 3.35 4.51l-.93 4.02c-.55 2.39-1.59 3.22-4.9 3.22h-2.55c-3.17 0-4.17-.93-4.17-3.99Z"
          />
        </g>
      </g>
      <g data-part="plus" opacity="0">
        <path d="M1.67 4.32h3.86M3.6 2.39v3.86" />
      </g>
      <g data-part="one" opacity="0">
        <path d="M7.41 3.07l1.66-1.28v4.79" />
      </g>
    </AnimatedIcon>
  );
}

/** Like in circle. */
export function ThumbsUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up-3">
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
