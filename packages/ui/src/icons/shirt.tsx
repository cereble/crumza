import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shirt. */
export function ShirtIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shirt">
      <path
        data-part="left"
        data-fill="solid"
        d="M6.92 4.02L6.13 4.41C4.98 4.98 4.52 5.46 3.86 6.57L2.92 8.16C2.03 9.67 2.18 10.31 3.69 11.21L6.06 12.62Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M17.08 4.02L17.87 4.41C19.02 4.98 19.48 5.46 20.14 6.57L21.08 8.16C21.97 9.67 21.82 10.31 20.31 11.21L17.94 12.62Z"
      />
      <path
        data-part="body"
        data-fill="surface"
        d="M6.92 4.02L8.05 3.46Q8.8 3.09 9.14 3.87C10.29 6.51 13.71 6.51 14.86 3.87Q15.2 3.09 15.95 3.46L17.08 4.02C17.77 5.84 17.94 7.38 17.94 9.89V17.06C17.94 20.03 17.13 20.84 14.16 20.84H9.84C6.87 20.84 6.06 20.03 6.06 17.06V9.89C6.06 7.38 6.23 5.84 6.92 4.02Z"
      />
      <path
        data-part="seams"
        stroke="none"
        data-fill="cutout"
        d="M5.32 9.75Q4.36 11.09 4.36 13.18M18.68 9.75Q19.64 11.09 19.64 13.18"
      />
      <path
        data-part="heart"
        opacity="0"
        data-fill="hole"
        d="M12 11.77C11.08 9.61 8.96 9.9 8.96 11.99C8.96 13.48 10.12 14.7 11.59 15.7Q12 15.98 12.41 15.7C13.88 14.7 15.04 13.48 15.04 11.99C15.04 9.9 12.92 9.61 12 11.77Z"
      />
    </AnimatedIcon>
  );
}
