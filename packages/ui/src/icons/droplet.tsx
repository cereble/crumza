import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Droplet. */
export function DropletIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet">
      <path
        data-part="water"
        data-fill="solid"
        d="M10.52 3.68C11.47 2.32 12.53 2.32 13.48 3.68C15.92 7.17 19.1 9.72 19.1 14.07C19.1 18.53 16.46 21.17 12 21.17C7.54 21.17 4.9 18.53 4.9 14.07C4.9 9.72 8.08 7.17 10.52 3.68Z"
      />
      <path data-part="reflection" data-fill="cutout" d="M8.92 13.1C8.58 15.11 9.54 16.73 11.28 17.13" />
    </AnimatedIcon>
  );
}
