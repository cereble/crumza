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

/** Discount circle. */
export function DiscountIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount-2">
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

/** Sale tag. */
export function DiscountIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount-3">
      <path
        data-part="back"
        data-fill="solid"
        d="M9.25 5.41C11.35 5.41 12.3 5.67 13.62 6.99L18.45 11.82C20.28 13.65 20.28 14.73 18.45 16.56L16.51 18.5C14.93 20.08 13.67 20.08 12.09 18.5L6.13 12.54Z"
      />
      <g data-part="price">
        <path
          data-fill="paper"
          stroke="none"
          d="M6.5 1H9.15C12.22 1 13.55 1.7 15.85 4L20.79 8.94C23.71 11.86 23.71 14.8 20.79 17.72L18.15 20.36L6.5 10.21Z"
        />
        <path
          data-fill="surface"
          d="M3.12 7.78C3.12 4 4 3.12 7.78 3.12H9.15C11.86 3.12 12.33 3.53 14.33 5.53L19.27 10.47C21.62 12.82 21.62 13.84 19.27 16.19L16.19 19.27C13.84 21.62 12.82 21.62 10.47 19.27L5.53 14.33C3.53 12.33 3.12 11.86 3.12 9.15Z"
        />
        <path data-fill="cutout" d="M10.55 14.93L14.93 10.55" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="10.25" cy="10.25" r="1.39" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="15.22" cy="15.22" r="1.39" />
      </g>
      <circle data-fill="hole" fill="currentColor" stroke="none" cx="7.1" cy="7.1" r="1.72" />
    </AnimatedIcon>
  );
}
