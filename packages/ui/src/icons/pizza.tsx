import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pizza. */
export function PizzaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza">
      <path data-part="long" d="M12.42 6.85C12.44 9.4 12.05 12.64 13.06 14.9" />
      <path data-part="short" d="M16.2 5.8C16.68 8.04 16.74 10.1 16.34 11.94" />
      <g data-part="slice">
        <path
          data-fill="surface"
          d="M3.54 8.04C2.56 6.48 2.87 5.6 4.52 4.8C8.8 2.73 15.2 2.73 19.48 4.8C21.13 5.6 21.44 6.48 20.46 8.04L13.8 18.98C12.65 20.74 11.35 20.74 10.2 18.98Z"
        />
        <path data-fill="cutout" d="M5.65 9.24C9.3 7.06 14.7 7.06 18.35 9.24" />
        <path
          data-fill="cutout"
          d="M9.25 11.28l.21-.36h.42l.21.36-.21.36h-.42ZM13.89 11.14l.21-.36h.42l.21.36-.21.36h-.42ZM11.58 15l.21-.36h.42l.21.36-.21.36h-.42Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Pizza pie. */
export function PizzaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-2">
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

/** Pizza box. */
export function PizzaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-3">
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
