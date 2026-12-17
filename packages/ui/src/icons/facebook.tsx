import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Facebook, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FacebookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="facebook">
      <g data-part="like">
        <path d="M17.6 2.3L18.4 0.91" />
        <path d="M23.2 12L24.8 12" />
        <path d="M17.6 21.7L18.4 23.09" />
        <path d="M6.4 21.7L5.6 23.09" />
        <path d="M0.8 12L-0.8 12" />
        <path d="M6.4 2.3L5.6 0.91" />
      </g>
      <g data-part="badge">
        <circle data-fill="solid" cx="12" cy="12.04" r="9.5" />
        <g data-part="f">
          <path
            data-fill="hole"
            d="M14.21 6.34L13.25 6.45L12.51 6.63L12.14 6.78L11.82 6.95L11.56 7.13L11.25 7.42L10.99 7.75L10.79 8.09L10.6 8.58L10.46 9.08L10.37 9.67L10.32 10.18L10.3 12.09L10.26 12.27L10.19 12.43L9.98 12.68L9.82 12.77L9.67 12.82L8.22 12.84L8.18 12.87L8.18 14.37L8.24 14.39L9.51 14.39L9.71 14.42L9.9 14.5L10.07 14.63L10.19 14.8L10.27 14.99L10.3 15.24L10.3 21.3L10.31 21.37L10.35 21.39L11.04 21.49L11.62 21.53L12.38 21.53L12.44 21.5L12.45 15.2L12.49 14.96L12.6 14.73L12.83 14.51L13.14 14.4L15.32 14.39L15.38 14.34L15.64 12.92L15.62 12.85L13.08 12.82L12.86 12.74L12.67 12.59L12.53 12.39L12.46 12.15L12.45 10.57L12.53 9.95L12.61 9.6L12.73 9.28L12.91 8.96L13.09 8.71L13.32 8.48L13.65 8.24L13.96 8.08L14.27 7.97L14.64 7.88L15.03 7.83L15.95 7.82L15.99 7.79L15.99 6.53L15.97 6.47L15.09 6.36z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
