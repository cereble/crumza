import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thundercloud. */
export function ThundercloudIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thundercloud">
      <path
        data-part="back"
        data-fill="solid"
        d="M6.62 10.47C4.02 10.47 2.78 9.42 2.78 7.6C2.78 5.89 3.8 4.79 5.32 4.27C5.76 4.11 6.03 3.94 6.39 3.71C7.32 3.09 8.43 2.68 10.45 2.68C13.28 2.68 15.08 4.28 15.08 6.77C15.08 9.19 13.55 10.47 10.8 10.47Z"
      />
      <g data-part="front">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M13.55 14.93C9.92 14.93 7.72 12.93 7.72 9.48C7.72 6.01 10.12 3.78 13.64 3.78C15.81 3.78 17.51 4.63 18.71 5.87C21.17 6.1 23.12 7.73 23.12 10.4C23.12 13.23 21 14.93 17.87 14.93Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M13.55 12.95C11.14 12.95 9.7 11.76 9.7 9.48C9.7 7.18 11.19 5.76 13.64 5.76C15.33 5.76 16.94 6.52 17.65 7.77C19.85 7.78 21.14 8.6 21.14 10.4C21.14 12.12 20.01 12.95 17.87 12.95Z"
        />
      </g>
      <path
        data-part="strike"
        data-fill="ink"
        d="M7.07 14.11L4.86 16.58Q4.36 17.2 5.13 17.2H9.32Q10.04 17.2 9.59 17.74L6.93 20.54"
      />
      <path data-part="rain-left" opacity="0" d="M6.03 16.29L4.82 19.28" />
      <path data-part="rain-middle" opacity="0" d="M10.34 16.29L9.52 18.32" />
      <path data-part="rain-right" opacity="0" d="M17.78 16.29L16.57 19.28" />
    </AnimatedIcon>
  );
}
