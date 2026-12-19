import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shuffle. */
export function ShuffleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shuffle">
      <path
        data-part="rising"
        data-fill="ink"
        d="M3.75 17.65H5.95C10.4 17.65 12.2 6.35 16.65 6.35H20.55M17.65 3.45L20.16 5.67Q21.02 6.35 20.16 7.03L17.65 9.25"
      />
      <path
        data-part="falling"
        data-fill="ink"
        d="M3.75 6.35H5.95C6.93 6.35 7.78 6.9 8.56 7.75M14.04 16.25C14.82 17.1 15.67 17.65 16.65 17.65H20.55M17.65 14.75L20.16 16.97Q21.02 17.65 20.16 18.33L17.65 20.55"
      />
    </AnimatedIcon>
  );
}
