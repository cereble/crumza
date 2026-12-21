import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Agreement. */
export function AgreementIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="agreement">
      <g data-part="left-arm">
        <path d="M5.84 13.27L8.83 15.22Q9.51 15.67 10.33 15.7L11.65 15.77" />
        <circle data-fill="always" cx="11.65" cy="15.77" r="0.6" />
      </g>
      <g data-part="right-arm">
        <path d="M18.16 13.27L15.17 15.22Q14.49 15.67 13.67 15.7L12.35 15.77" />
        <circle data-fill="always" cx="12.35" cy="15.77" r="0.6" />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M5.06 3.5C6.55 3.5 7.56 4.47 7.56 5.99C7.56 7.51 6.55 8.48 5.06 8.48C3.57 8.48 2.56 7.51 2.56 5.99C2.56 4.47 3.57 3.5 5.06 3.5Z"
        />
        <path
          data-fill="surface"
          d="M4.95 11.91C6.47 11.91 7.23 12.99 6.97 15.02L6.46 18.29C6.2 20.13 5.96 20.52 4.46 20.52C2.98 20.52 2.46 19.99 2.46 18.23L2.46 15.07C2.46 12.92 3.26 11.91 4.95 11.91Z"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M18.94 3.5C17.45 3.5 16.44 4.47 16.44 5.99C16.44 7.51 17.45 8.48 18.94 8.48C20.43 8.48 21.44 7.51 21.44 5.99C21.44 4.47 20.43 3.5 18.94 3.5Z"
        />
        <path
          data-fill="surface"
          d="M19.05 11.91C17.53 11.91 16.77 12.99 17.03 15.02L17.54 18.29C17.8 20.13 18.04 20.52 19.54 20.52C21.02 20.52 21.54 19.99 21.54 18.23L21.54 15.07C21.54 12.92 20.74 11.91 19.05 11.91Z"
        />
      </g>
    </AnimatedIcon>
  );
}
