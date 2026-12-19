import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Credit card. */
export function CreditCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="credit-card">
      <path
        data-part="back"
        opacity="0"
        data-fill="solid"
        d="M8.08 6.45H15.92C19.04 6.45 20 7.41 20 10.53V13.47C20 16.59 19.04 17.55 15.92 17.55H8.08C4.96 17.55 4 16.59 4 13.47V10.53C4 7.41 4.96 6.45 8.08 6.45Z"
      />
      <g data-part="front">
        <path
          data-fill="hole"
          stroke="none"
          d="M2 12V16C2 19.1 3.65 20.85 7.2 20.85H16.8C20.35 20.85 22 19.1 22 16V12Z"
        />
        <path
          data-fill="surface"
          d="M7.2 5.65H16.8C20.1 5.65 21.1 6.65 21.1 9.95V14.05C21.1 17.35 20.1 18.35 16.8 18.35H7.2C3.9 18.35 2.9 17.35 2.9 14.05V9.95C2.9 6.65 3.9 5.65 7.2 5.65Z"
        />
        <path data-fill="cutout" d="M3.98 9.95H20.02M6.4 14.25H10.95" />
      </g>
    </AnimatedIcon>
  );
}
