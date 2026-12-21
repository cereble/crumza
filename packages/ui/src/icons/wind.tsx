import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wind. */
export function WindIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind">
      <path
        data-part="gust"
        data-fill="ink"
        d="M3.6 8H9.6C11.38 8 12.35 7.04 12.35 5.3C12.35 3.56 11.38 2.6 9.6 2.6C8.46 2.6 7.69 3.02 7.2 3.8"
      />
      <path
        data-part="breeze"
        data-fill="ink"
        d="M5.6 12H17C19 12 20.05 10.94 20.05 8.95C20.05 7.1 19.24 6.08 17.92 5.86"
      />
      <path
        data-part="eddy"
        data-fill="ink"
        d="M3.6 16H12.8C14.69 16 15.65 16.96 15.65 18.7C15.65 20.44 14.69 21.4 12.8 21.4C11.6 21.4 10.77 20.98 10.3 20.2"
      />
    </AnimatedIcon>
  );
}
