import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Key. */
export function KeyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key">
      <g data-part="blade">
        <path
          data-fill="solid"
          d="M14.85 3.76C18.49 3.76 20.24 5.51 20.24 9.15S18.49 14.54 14.85 14.54C13.42 14.54 13.05 14.1 12.14 14.1H11.53Q11.06 14.1 11.06 14.57V16.28Q11.06 17.23 10.11 17.23H8.09Q7.58 17.23 7.58 17.74V19.46Q7.58 20.4 6.64 20.4H4.95Q3.6 20.4 3.6 19.05V16.94Q3.6 16 4.27 15.33L9.02 10.58C9.49 10.11 9.46 9.96 9.46 9.15C9.46 5.51 11.21 3.76 14.85 3.76Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M15.35 6.81a1.84 1.84 0 1 1 0 3.68a1.84 1.84 0 1 1 0-3.68Z"
        />
      </g>
    </AnimatedIcon>
  );
}
