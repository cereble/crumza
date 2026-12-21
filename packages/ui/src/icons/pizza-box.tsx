import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pizza box. */
export function PizzaBoxIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-box">
      <g data-part="wedge">
        <path
          data-fill="solid"
          d="M5.28 8.4C4.64 7.41 4.87 6.64 5.99 6.11C9.52 4.46 14.48 4.46 18.01 6.11C19.13 6.64 19.36 7.41 18.72 8.4L13.33 16.06C12.67 17.08 11.33 17.08 10.67 16.06Z"
        />
        <path data-fill="cutout" d="M8.57 8.25C10.62 7.66 13.38 7.66 15.43 8.25" />
        <path data-fill="cutout" d="M10.61 10.76L10.66 10.73M12.93 12.06L12.98 12.03" />
      </g>
      <g data-part="carton">
        <path d="M2.63 16.32L3.49 14.37C3.8 13.7 4.25 13.33 4.88 13.29M21.37 16.32L20.51 14.37C20.2 13.7 19.75 13.33 19.12 13.29" />
        <path
          data-fill="surface"
          d="M2.63 16.32H21.37V17.97C21.37 20.74 20.38 21.43 17.78 21.43H6.22C3.62 21.43 2.63 20.74 2.63 17.97Z"
        />
        <path data-fill="cutout" d="M10.56 18.87H13.44" />
      </g>
    </AnimatedIcon>
  );
}
