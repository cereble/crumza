import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fork. */
export function ForkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fork">
      <g data-part="leaf">
        <path
          data-fill="solid"
          d="M13.33 18.34C9.28 10.72 13.06 5.64 19.76 4.8Q20.54 4.71 20.68 5.52C22.06 13.31 19.96 17.77 13.33 18.34Z"
        />
        <path data-part="rib" data-fill="cutout" d="M14.61 15.05Q15.14 12.71 16.83 10.12" />
        <path data-part="vein" data-fill="cutout" d="M15.14 13.41L17.61 12.79" />
      </g>
      <path
        data-part="dew"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M18.12 14.16C17.45 14.96 16.44 16.21 16.44 17.11A1.68 1.68 0 1 0 19.8 17.11C19.8 16.21 18.79 14.96 18.12 14.16Z"
      />
      <g data-part="fork">
        <path
          data-part="edge"
          opacity="0"
          data-fill="paper"
          stroke="none"
          d="M5.4 3.5C5.4 1.08 9.71 1.08 9.96 3.17C10.49 6.87 10.99 10.22 7.63 12.27L8.31 19.51H5.4Z"
        />
        <path d="M2.7 3.5Q2.41 5.22 2.41 7.39C2.41 11.87 8.39 11.87 8.39 7.39Q8.39 5.22 8.1 3.5M5.4 3.06V10.75" />
        <path
          data-fill="always"
          stroke="none"
          d="M4.52 10.63Q4.55 14.3 3.93 19.95C3.64 22.3 7.14 22.3 6.87 19.95Q6.26 14.3 6.28 10.63Z"
        />
      </g>
    </AnimatedIcon>
  );
}
