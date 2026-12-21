import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Zoom in. */
export function ZoomInIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="zoom-in">
      <g data-part="lens">
        <path data-part="grip" data-fill="ink" d="M15.7 15.7c1.39 1.52 3.49 3.68 5.18 5.13" />
        <path
          data-fill="solid"
          d="M10.1 2.62C14.76 2.62 17.58 5.44 17.58 10.1S14.76 17.58 10.1 17.58 2.62 14.76 2.62 10.1 5.44 2.62 10.1 2.62Z"
        />
        <path data-part="left" data-fill="cutout" d="M10.1 10.1h-3.08" />
        <path data-part="right" data-fill="cutout" d="M10.1 10.1h3.08" />
        <path data-part="top" data-fill="cutout" d="M10.1 10.1v-3.08" />
        <path data-part="bottom" data-fill="cutout" d="M10.1 10.1v3.08" />
      </g>
    </AnimatedIcon>
  );
}
