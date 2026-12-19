import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sandwich. */
export function SandwichIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich">
      <g data-part="wedge">
        <path
          data-part="whole"
          data-fill="solid"
          d="M4.82 12.13C2.57 12.13 1.99 11.13 3.05 9.36L6.29 4.42C7.35 2.66 8.26 2.28 10 3.33L19.48 9.08C22.21 10.74 21.77 12.13 18.51 12.13Z"
        />
        <path
          data-part="bitten"
          opacity="0"
          data-fill="solid"
          d="M4.82 12.13C2.57 12.13 1.99 11.13 3.05 9.36L6.29 4.42C7.35 2.66 8.26 2.28 10 3.33L11.83 4.44C11.31 6.44 12.74 7.64 14.38 7.22C15 9.05 16.87 9.51 18.19 8.3L19.48 9.08C22.21 10.74 21.77 12.13 18.51 12.13Z"
        />
        <path data-fill="cutout" d="M7.28 8.42L8.68 6.53" />
        <path
          data-part="cheese"
          d="M2.91 15.74C4.77 14.42 6.05 14.73 7.38 15.93L8.56 16.98Q9.33 17.67 10.22 17.07L12.43 15.57C13.88 14.58 15.23 14.96 16.68 15.59C18.26 16.27 19.56 16.12 21.09 15.32"
        />
        <path d="M2.93 18.99C3.28 20.49 4.48 21.13 6.85 21.13H17.15C19.52 21.13 20.72 20.49 21.07 18.99" />
      </g>
      <path
        data-part="crumb"
        opacity="0"
        data-fill="always"
        d="M15.14 2.97Q15.02 2.51 15.47 2.56L16.45 2.69Q16.87 2.75 16.58 3.16L16.01 3.95Q15.65 4.45 15.47 3.9Z"
      />
      <path data-part="fleck" opacity="0" d="M20.14 5.46L20.89 4.88" />
    </AnimatedIcon>
  );
}

/** Layered sandwich. */
export function SandwichIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich-2">
      <g data-part="toast">
        <path data-part="pick" data-fill="always" d="M7.31 7.55L8.47 3.49L12.66 4.42L8.073 4.88Z" />
        <path
          data-fill="solid"
          d="M5.13 12.38C2.91 12.38 2.08 11.53 3.34 9.81C4.45 8.3 5.6 7.96 7.85 7.96H16.15C18.4 7.96 19.55 8.3 20.66 9.81C21.92 11.53 21.09 12.38 18.87 12.38Z"
        />
      </g>
      <path
        data-part="cheese"
        data-fill="always"
        opacity="0"
        d="M13.97 12.83L19.26 11.27L18.66 13.21Q18.49 13.7 17.71 13.59Z"
      />
      <path
        data-part="leaf"
        d="M3.39 16.35C4.97 15.01 6.44 15.12 8.1 16.32C9.67 17.47 10.82 17.44 12.49 16.22C13.77 15.13 15.38 15.38 16.91 16.28C18.37 17.18 19.28 17.22 20.69 15.91"
      />
      <path data-part="base" d="M3 19.46C3.85 20.93 4.75 21.12 7.16 21.12H16.84C19.25 21.12 20.15 20.93 21 19.46" />
    </AnimatedIcon>
  );
}

/** Sub. */
export function SandwichIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich-3">
      <g data-part="roll">
        <path
          data-fill="solid"
          d="M4.159 14.466C3.371 14.998 2.982 14.85 2.589 14.017C1.512 11.704 2.599 9.704 5.235 7.926L10.757 4.202C13.393 2.424 15.655 2.165 17.396 4.03C18.021 4.706 18.012 5.122 17.224 5.654Z"
        />
        <path data-fill="cutout" d="M4.45 9.445Q5.554 9.436 6.298 9.948" />
        <path data-fill="cutout" d="M7.387 7.307Q8.491 7.298 9.268 7.86" />
        <path data-fill="cutout" d="M10.397 5.277Q11.5 5.269 12.277 5.83" />
        <path
          data-part="greens"
          d="M5.424 17.666C6.068 15.652 9.162 16.411 10.04 14.191S14.006 13.132 14.931 10.891S18.775 9.867 19.448 7.627"
        />
        <path
          data-fill="solid"
          d="M7.626 19.607C6.946 20.065 6.868 20.468 7.558 20.919C8.866 21.785 10.482 21.516 12.422 20.207L19.452 15.465C21.209 14.28 22.015 12.917 21.701 11.379C21.542 10.57 21.147 10.486 20.467 10.945Z"
        />
      </g>
      <path data-part="steam-one" d="M5.31 5.1C3.61 4.06 6.89 3.58 5.04 2.1" pathLength="1" opacity="0" />
      <path data-part="steam-two" d="M9.44 4.33C7.87 3.27 11.29 3.41 9.04 2.14" pathLength="1" opacity="0" />
    </AnimatedIcon>
  );
}
