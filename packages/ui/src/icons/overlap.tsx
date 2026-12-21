import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Overlap. */
export function OverlapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="overlap">
      <path
        data-part="square"
        data-fill="solid"
        d="M6.79 3.11H8.23C11.38 3.11 12.3 4.03 12.3 7.18V8.62C12.3 11.77 11.38 12.69 8.23 12.69H6.79C3.64 12.69 2.72 11.77 2.72 8.62V7.18C2.72 4.03 3.64 3.11 6.79 3.11Z"
      />
      <path
        data-part="triangle"
        data-fill="solid"
        d="M17.32 2.97C18.03 1.74 18.71 1.74 19.42 2.97L21.42 6.44C21.98 7.41 21.6 8.03 20.48 8.03H16.26C15.14 8.03 14.76 7.41 15.32 6.44Z"
      />
      <circle
        data-part="circle"
        data-fill="knockout"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        cx="13.75"
        cy="15.75"
        r="5.56"
      />
    </AnimatedIcon>
  );
}
