import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Forward. */
export function ForwardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="forward">
      <path
        data-part="flight"
        data-fill="solid"
        d="M13.3 7.65C13.3 8.17 13.06 8.33 12.47 8.35C6.5 8.55 3.81 11.45 3.43 17.7C3.37 18.76 3.86 18.98 4.61 18.24C6.84 15.85 9.13 14.57 12.47 14.65C13.06 14.66 13.3 14.83 13.3 15.35V17.42C13.3 19.15 14 19.46 15.19 18.25L19.73 13.63C21.37 11.96 21.37 11.04 19.73 9.37L15.19 4.75C14 3.54 13.3 3.85 13.3 5.58Z"
      />
    </AnimatedIcon>
  );
}
