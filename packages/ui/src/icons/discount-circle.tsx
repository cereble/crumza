import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Discount circle. */
export function DiscountCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount-circle">
      <g data-part="upper">
        <path data-fill="solid" d="M6.04 18.52A8.83 8.83 0 1 1 18.52 6.04" />
        <path stroke="none" data-fill="solid" d="M6.64 19.12L19.12 6.64L17.74 5.26L5.26 17.74Z" />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="8.92" cy="8.92" r="1.65" />
      </g>
      <g data-part="lower">
        <path data-fill="solid" d="M17.96 5.48A8.83 8.83 0 1 1 5.48 17.96" />
        <path stroke="none" data-fill="solid" d="M17.36 4.88L4.88 17.36L6.26 18.74L18.74 6.26Z" />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="15.08" cy="15.08" r="1.65" />
      </g>
      <g data-part="blade">
        <path data-fill="cutout" d="M8.78 15.22L15.22 8.78" />
      </g>
    </AnimatedIcon>
  );
}
