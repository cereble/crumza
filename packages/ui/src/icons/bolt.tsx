import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bolt. */
export function BoltIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt">
      <g data-part="strike">
        <path
          data-fill="solid"
          d="M13.07 2.94C14.24 1.66 15.6 2.26 15.29 3.95L14.81 6.57C14.58 7.83 14.99 8.32 16.26 8.32H18.48C20.85 8.32 21.37 9.57 19.78 11.31L10.93 21.06C9.76 22.34 8.4 21.74 8.71 20.05L9.19 17.43C9.42 16.17 9.01 15.68 7.74 15.68H5.52C3.15 15.68 2.63 14.43 4.22 12.69Z"
        />
        <g data-part="current" opacity="0">
          <path
            data-fill="cutout"
            d="M12.08 8.9L9.92 11.24C9.46 11.75 9.59 12 10.28 12H13.72C14.41 12 14.54 12.25 14.08 12.76L11.92 15.1"
          />
        </g>
      </g>
      <g data-part="lift" opacity="0">
        <path d="M4.29 9.72C5.5 7.99 7.76 5.73 9.51 4.55" />
      </g>
      <g data-part="wake" opacity="0">
        <path d="M19.71 14.28C18.5 16.01 16.24 18.27 14.49 19.45" />
      </g>
    </AnimatedIcon>
  );
}
