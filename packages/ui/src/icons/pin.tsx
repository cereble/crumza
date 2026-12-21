import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pin. */
export function PinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin">
      <g data-part="tack">
        <path
          stroke="none"
          data-fill="always"
          d="M9.62 16.06L4.08 20.87C3.51 21.37 2.63 20.49 3.13 19.92L7.94 14.38Z"
        />
        <path
          data-fill="solid"
          d="M18.86 8.14C20.47 9.75 20.72 10.86 19.68 11.9C18.45 13.13 16.96 11.38 15.7 12.64C14.64 13.7 14.49 14.33 14.84 15.56C15.2 16.79 15.06 18.14 14.58 18.63C13.55 19.66 12.47 19.18 9.77 16.47L7.53 14.23C4.82 11.53 4.34 10.45 5.37 9.42C5.86 8.94 7.21 8.8 8.44 9.16C9.67 9.51 10.3 9.36 11.36 8.3C12.62 7.04 10.87 5.55 12.1 4.32C13.14 3.28 14.25 3.53 15.86 5.14Z"
        />
      </g>
    </AnimatedIcon>
  );
}
