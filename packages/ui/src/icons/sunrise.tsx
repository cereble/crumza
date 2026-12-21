import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sunrise. */
export function SunriseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sunrise">
      <g data-part="sun">
        <path d="M12 7.45V5.45" />
        <circle data-fill="solid" cx="12" cy="14.03" r="3.76" />
      </g>
      <g data-part="west">
        <path d="M6.190 10.941 4.424 10.002M8.611 8.390 7.581 6.676" />
      </g>
      <g data-part="east">
        <path d="M15.389 8.390 16.419 6.676M17.810 10.941 19.576 10.002" />
      </g>
      <g data-part="horizon">
        <path
          data-fill="paper"
          stroke="none"
          d="M2.58 16.1C4.89 16.1 5.52 15.4 7.48 15.4C9.49 15.4 10.15 16.45 12.41 16.45C14.3 16.45 15.28 15.4 17 15.4C18.5 15.4 19.41 16.1 21.42 16.1V21.06H2.58Z"
        />
        <path d="M2.58 16.1C4.89 16.1 5.52 15.4 7.48 15.4C9.49 15.4 10.15 16.45 12.41 16.45C14.3 16.45 15.28 15.4 17 15.4C18.5 15.4 19.41 16.1 21.42 16.1" />
      </g>
      <g data-part="reflection">
        <path d="M6.42 19.94C8.46 19.94 9.25 20.62 11.57 20.62C13.89 20.62 15.06 19.8 17.58 19.8" />
      </g>
    </AnimatedIcon>
  );
}
