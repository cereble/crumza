import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Discount. */
export function DiscountIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount">
      <path data-part="beam" data-fill="ink" d="M5.9 19.05L18.1 4.95" />
      <path
        data-part="high"
        data-fill="solid"
        d="M7.095 4.47C8.875 4.47 9.72 5.315 9.72 7.095S8.875 9.72 7.095 9.72S4.47 8.875 4.47 7.095S5.315 4.47 7.095 4.47Z"
      />
      <path
        data-part="low"
        data-fill="solid"
        d="M16.905 14.28C18.685 14.28 19.53 15.125 19.53 16.905S18.685 19.53 16.905 19.53S14.28 18.685 14.28 16.905S15.125 14.28 16.905 14.28Z"
      />
    </AnimatedIcon>
  );
}
