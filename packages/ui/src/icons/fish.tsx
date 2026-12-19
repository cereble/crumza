import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fish. */
export function FishIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fish">
      <path
        data-part="tail"
        data-fill="solid"
        d="M15.6 12C16.89 10.31 18.16 8.95 19.08 8.49C19.58 8.24 20.04 8.17 20.44 8.49C20.84 8.81 20.9 9.19 20.83 9.75C20.64 11.27 20.64 12.73 20.83 14.25C20.9 14.81 20.84 15.19 20.44 15.51C20.04 15.83 19.58 15.76 19.08 15.51C18.16 15.05 16.89 13.69 15.6 12Z"
      />
      <g data-part="swim">
        <path
          data-fill="solid"
          d="M3.22 12.21C3.22 9.94 5.15 8.17 7.23 7.91C8.03 7.81 8.37 7.45 8.93 6.89C9.87 5.95 10.69 5.48 11.82 5.48C12.67 5.48 13.1 5.93 13.1 6.59C13.1 7.04 12.88 7.22 12.88 7.76C12.88 8.34 13.15 8.67 13.61 9.13C14.43 9.95 15.02 10.84 15.6 12C13.98 15.24 11.97 17.05 8.81 17.05C5.65 17.05 3.22 15.12 3.22 12.21Z"
        />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="7.26" cy="11.85" r="1.2" />
      </g>
      <circle data-part="bubble" opacity="0" cx="3.73" cy="8.68" r="1.55" />
      <circle data-part="pearl" opacity="0" data-fill="always" stroke="none" cx="2.87" cy="10.04" r="1.19" />
    </AnimatedIcon>
  );
}
