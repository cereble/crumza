import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sunglasses. */
export function SunglassesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sunglasses">
      <path
        data-part="face"
        data-fill="solid"
        d="M12 2.86C18.42 2.86 21.14 5.58 21.14 12S18.42 21.14 12 21.14S2.86 18.42 2.86 12S5.58 2.86 12 2.86Z"
      />
      <path data-part="eyes" data-fill="cutout" opacity="0" d="M9 6.65v1M15 6.65v1" />
      <path
        data-part="mouth"
        data-fill="cutout"
        d="M8.88 15.4C9.754 16.401 10.92 16.79 12 16.79S14.246 16.401 15.12 15.4"
      />
      <path
        data-part="shades"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M6.37 8.03C5.65 8.03 5.37 8.28 5.37 9.03C5.37 11.39 6.364 12.13 8.25 12.13C10.05 12.13 10.71 11.68 10.95 10.15C11.01 9.767 11.11 9.65 11.47 9.65H12.53C12.89 9.65 12.99 9.767 13.05 10.15C13.29 11.68 13.95 12.13 15.75 12.13C17.636 12.13 18.63 11.39 18.63 9.03C18.63 8.28 18.35 8.03 17.63 8.03Z"
      />
      <path
        data-part="reflection"
        data-fill="surface"
        stroke="none"
        d="M6.877 10.127l.9 -.9A0.57 0.57 0 0 1 8.583 10.033l-.9 .9A0.57 0.57 0 0 1 6.877 10.127ZM14.377 10.127l.9 -.9A0.57 0.57 0 0 1 16.083 10.033l-.9 .9A0.57 0.57 0 0 1 14.377 10.127Z"
      />
    </AnimatedIcon>
  );
}
