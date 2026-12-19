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

/** Compact umbrella. */
export function UmbrellaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella-2">
      <path
        data-part="drip-left"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M3.75 10.56Q4 10.2 4.25 10.56C4.59 11.04 5.34 11.84 5.34 12.55C5.34 14.19 2.66 14.19 2.66 12.55C2.66 11.84 3.41 11.04 3.75 10.56Z"
      />
      <path
        data-part="drip-right"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M19.75 10.56Q20 10.2 20.25 10.56C20.59 11.04 21.34 11.84 21.34 12.55C21.34 14.19 18.66 14.19 18.66 12.55C18.66 11.84 19.41 11.04 19.75 10.56Z"
      />
      <g data-part="swing">
        <path data-part="handle" data-fill="ink" d="M12 9.45V18.35C12 22.01 17.1 21.99 17.1 18.35" />
        <path d="M12 4.4V2.6" />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M2.96 12.26C3.26 7.37 6.88 4.22 12 4.22S20.74 7.37 21.04 12.26Q21.1 13.32 20.23 12.78C18.74 11.8 17.05 11.84 15.62 12.83Q15.08 13.23 14.52 12.84C12.94 11.78 11.06 11.78 9.48 12.84Q8.92 13.23 8.38 12.83C6.95 11.84 5.26 11.8 3.77 12.78Q2.9 13.32 2.96 12.26Z"
        />
        <path data-part="gleam" data-fill="cutout" d="M7.15 9Q8.17 7.54 9.9 7.32" />
      </g>
    </AnimatedIcon>
  );
}

/** Parasol. */
export function UmbrellaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella-3">
      <path data-part="sand" d="M6.5 21.26C11.46 19.85 17.08 19.72 21.34 21.26" />
      <g data-part="shade">
        <path d="M14.14 20.18L10.51 12.02" />
        <path
          data-fill="solid"
          d="M2.9 15.2C1.52 11.12 3.31 7.68 7.71 5.73S15.85 4.74 17.96 8.5Q18.49 9.42 17.36 9.31C15.96 9.12 14.68 9.69 13.8 10.94Q13.44 11.54 12.74 11.41C11.04 11.24 9.56 11.89 8.56 13.27Q8.18 13.88 7.5 13.75C5.98 13.57 4.71 14.13 3.91 15.3Q3.23 16.21 2.9 15.2Z"
        />
        <path data-fill="cutout" d="M7.67 12.63Q6.43 9.52 6.75 7.41M12.86 10.32Q11.38 7.32 9.6 6.14" />
      </g>
      <path
        data-part="wind"
        opacity="0"
        d="M2.32 5.06Q3.05 4.66 4.08 4.46C5.93 4.11 5.79 1.91 4.06 1.91Q3.46 1.91 3.06 2.31"
      />
    </AnimatedIcon>
  );
}
