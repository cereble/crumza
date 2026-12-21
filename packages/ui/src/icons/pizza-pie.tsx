import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pizza pie. */
export function PizzaPieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-pie">
      <g data-part="crust">
        <path
          data-fill="solid"
          d="M11.37 5.94L10.44 10.94C10.03 13.13 10.87 13.97 13.06 13.56L18.06 12.63C19.55 12.36 20.4 12.79 20.09 14.4A8.72 8.72 0 1 1 9.6 3.91C11.21 3.6 11.64 4.45 11.37 5.94Z"
        />
        <path data-fill="cutout" d="M7.46 8.27L7.5 8.23M11.05 17.15L11.09 17.19M15.96 16.17L16 16.13" />
        <path data-fill="cutout" d="M5.91 12.5C5.91 13.85 6.46 15.22 7.4 16.05" />
      </g>
      <g data-part="slice">
        <path
          data-fill="solid"
          d="M14.64 4.63C14.89 3.21 15.54 2.82 16.8 3.38C18.59 4.18 19.82 5.41 20.62 7.2C21.18 8.46 20.79 9.11 19.37 9.36L16.1 9.96C14.39 10.28 13.72 9.61 14.04 7.9Z"
        />
        <path data-fill="cutout" d="M16.89 7.11L16.93 7.07" />
      </g>
    </AnimatedIcon>
  );
}
