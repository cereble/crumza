import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Medal. */
export function MedalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="medal">
      <path
        data-part="ribbon"
        data-fill="ink"
        d="M4.76 3.5H7.46C8.65 3.5 9.07 3.68 9.65 4.72L11.59 8.21Q12 8.95 12.41 8.21L14.35 4.72C14.93 3.68 15.35 3.5 16.54 3.5H19.24C20.49 3.5 20.76 3.96 19.99 5.04L15.91 10.65C15.29 11.48 14.77 11.7 13.67 11.7H10.33C9.23 11.7 8.71 11.48 8.09 10.65L4.01 5.04C3.24 3.96 3.51 3.5 4.76 3.5Z"
      />
      <g data-part="medallion">
        <circle data-fill="surface" cx="12" cy="15.35" r="6.1" />
        <path data-fill="cutout" d="M10.1 14.22L11.82 13Q12.36 12.62 12.36 13.28V17.55M10.76 17.55H13.96" />
      </g>
    </AnimatedIcon>
  );
}
