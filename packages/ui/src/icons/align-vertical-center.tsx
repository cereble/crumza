import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align vertical center. */
export function AlignVerticalCenterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-vertical-center">
      <path data-part="link" data-fill="ink" strokeLinecap="butt" d="M9.88 12H14.12" />
      <g data-part="left">
        <path data-fill="ink" d="M2.62 12H4.8" />
        <path
          data-fill="solid"
          d="M4.8 17.34V6.66C4.8 4.8 5.36 4.24 7.22 4.24H7.46C9.32 4.24 9.88 4.8 9.88 6.66V17.34C9.88 19.2 9.32 19.76 7.46 19.76H7.22C5.36 19.76 4.8 19.2 4.8 17.34Z"
        />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M19.2 12H21.38" />
        <path
          data-fill="solid"
          d="M14.12 14.72V9.28C14.12 7.42 14.68 6.86 16.54 6.86H16.78C18.64 6.86 19.2 7.42 19.2 9.28V14.72C19.2 16.58 18.64 17.14 16.78 17.14H16.54C14.68 17.14 14.12 16.58 14.12 14.72Z"
        />
      </g>
    </AnimatedIcon>
  );
}
