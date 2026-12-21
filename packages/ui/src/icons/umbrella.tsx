import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Umbrella. */
export function UmbrellaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella">
      <path data-part="handle" data-fill="ink" d="M12 11.03V18.24C12 21.91 17.18 21.91 17.18 18.57" />
      <path
        data-part="left"
        data-fill="solid"
        d="M12 4.62C6.92 4.62 3.35 7.18 2.91 11.61Q2.84 12.6 3.66 12.18C5.62 11.08 7.66 11.28 9.87 10.02"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M12 4.62C17.08 4.62 20.65 7.18 21.09 11.61Q21.16 12.6 20.34 12.18C18.38 11.08 16.34 11.28 14.13 10.02"
      />
      <g data-part="finial">
        <path d="M12 4.62V2.69" />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.94 11.18C9.13 8.22 10.08 4.62 12 4.62S14.87 8.22 15.06 11.18Q15.1 11.95 14.4 11.5C12.95 10.75 11.05 10.75 9.6 11.5Q8.9 11.95 8.94 11.18Z"
        />
      </g>
      <path
        data-part="west"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M4.73 1.62Q5 1.22 5.27 1.62C5.59 2.09 6.22 2.91 6.22 3.49C6.22 5.1 3.78 5.1 3.78 3.49C3.78 2.91 4.41 2.09 4.73 1.62Z"
      />
      <path
        data-part="east"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M18.73 1.62Q19 1.22 19.27 1.62C19.59 2.09 20.22 2.91 20.22 3.49C20.22 5.1 17.78 5.1 17.78 3.49C17.78 2.91 18.41 2.09 18.73 1.62Z"
      />
    </AnimatedIcon>
  );
}
