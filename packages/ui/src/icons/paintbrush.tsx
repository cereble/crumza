import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paintbrush. */
export function PaintbrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush">
      <path data-part="streak" opacity="0" data-fill="ink" d="M3.1 21.55H10.46" />
      <g data-part="painter">
        <path
          data-fill="solid"
          d="M3.71 19.49C5.2 17.84 5.21 16.68 5.64 14.97C6.17 12.95 7.18 11.94 9.07 11.53C11.53 8.48 13.82 6.38 16.66 4.39C18.53 3.26 20.35 5.03 19.13 6.87C17.65 9.22 14.91 12.04 12 14.46C11.16 18.69 7.89 19.81 3.71 19.49Z"
        />
        <path data-fill="cutout" d="M9.07 11.53L12 14.46" />
        <path
          stroke="none"
          data-fill="cutout"
          strokeLinecap="butt"
          d="M7.76 10.22L9.22 11.68M11.85 14.31L13.31 15.77"
        />
      </g>
      <circle
        data-part="bead"
        opacity="0"
        fill="currentColor"
        data-fill="always"
        stroke="none"
        cx="18.54"
        cy="19.12"
        r="1.13"
      />
    </AnimatedIcon>
  );
}
