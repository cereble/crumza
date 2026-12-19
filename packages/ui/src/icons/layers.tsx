import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layers. */
export function LayersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layers">
      <path
        data-part="base"
        data-fill="ink"
        d="M3.47 18.01Q3.77 18.53 4.85 19L9.64 21.09C11.4 21.86 12.6 21.86 14.36 21.09L19.15 19Q20.23 18.53 20.53 18.01"
      />
      <path
        data-part="leaf"
        data-fill="ink"
        d="M3.47 12.9Q3.77 13.42 4.85 13.89L9.64 15.98C11.4 16.75 12.6 16.75 14.36 15.98L19.15 13.89Q20.23 13.42 20.53 12.9"
      />
      <path
        data-part="cover"
        data-fill="solid"
        d="M4.85 5.26L9.64 3.17C11.4 2.4 12.6 2.4 14.36 3.17L19.15 5.26C21.8 6.42 21.8 7.78 19.15 8.94L14.36 11.03C12.6 11.8 11.4 11.8 9.64 11.03L4.85 8.94C2.2 7.78 2.2 6.42 4.85 5.26Z"
      />
    </AnimatedIcon>
  );
}
