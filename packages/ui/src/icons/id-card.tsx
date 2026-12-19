import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** ID card. */
export function IdCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="id-card">
      <g data-part="holder">
        <path
          data-fill="solid"
          d="M7.6 5.57H8.09C8.52 3.25 9.46 2.58 12 2.58S15.48 3.25 15.91 5.57H16.4C20.16 5.57 21.2 6.67 21.2 10.37V16C21.2 19.57 20.04 20.6 16.4 20.6H7.6C3.96 20.6 2.8 19.57 2.8 16V10.37C2.8 6.67 3.84 5.57 7.6 5.57Z"
        />
        <path data-fill="cutout" d="M10.86 6.22H13.14" />
        <path
          data-fill="hole"
          d="M8.38 8.59C9.68 8.59 10.23 9.23 10.23 10.49C10.23 11.73 9.56 12.41 8.38 12.41C7.18 12.41 6.53 11.73 6.53 10.49C6.53 9.23 7.06 8.59 8.38 8.59Z"
        />
        <path data-fill="cutout" d="M5.66 16.92C5.96 14.55 10.8 14.55 11.1 16.92" />
      </g>
      <path data-part="name" data-fill="cutout" transform="translate(2 5.12)" d="M12 6.22h3.85" />
      <path data-part="number" data-fill="cutout" transform="translate(4.13 9.04)" d="M12 6.22h-2.13" />
    </AnimatedIcon>
  );
}
