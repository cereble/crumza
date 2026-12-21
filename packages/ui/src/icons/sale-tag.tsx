import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sale tag. */
export function SaleTagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sale-tag">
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
