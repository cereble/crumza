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
