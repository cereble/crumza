import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Receipt. */
export function ReceiptIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="receipt">
      <g data-part="slip">
        <path
          data-fill="solid"
          d="M4.86 2.35V18.46C4.86 20.77 5.45 21.18 7.34 19.83L7.55 19.68Q8.6 18.93 9.65 19.68L10.95 20.61Q12 21.36 13.05 20.61L14.35 19.68Q15.4 18.93 16.45 19.68L16.66 19.83C18.55 21.18 19.14 20.77 19.14 18.46V2.35"
        />
        <path data-fill="cutout" d="M8.46 15.32H15.54" />
      </g>
      <path data-part="first" data-fill="cutout" d="M8.46 6.8H11.72M15.17 6.8H15.54" />
      <path data-part="second" data-fill="cutout" d="M8.46 11.06H10.61M15.17 11.06H15.54" />
      <path d="M2.08 4.46C2.08 2.86 2.67 2.35 4.6 2.35H19.4C21.33 2.35 21.92 2.86 21.92 4.46" />
    </AnimatedIcon>
  );
}
