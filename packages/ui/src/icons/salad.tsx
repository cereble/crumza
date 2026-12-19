import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Salad. */
export function SaladIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad">
      <g data-part="lettuce">
        <path
          data-fill="solid"
          d="M8.81 16.47C5.17 15.89 3.29 12.89 3.29 9.22C3.29 7.86 3.92 6.95 5.19 6.8C5.98 6.707 6.02 6.62 6.36 5.99C6.819 5.14 7.49 4.79 8.43 4.79C10.54 4.79 11.19 6.83 11.19 9.73C11.19 13.6 10.61 16.757 8.81 16.47Z"
        />
        <path data-fill="cutout" d="M6.78 9.44C7.68 10.67 7.91 12.91 8.17 15.98" />
      </g>
      <g data-part="tomato">
        <path d="M15.9 6.96C16.84 7.23 17.25 7.68 17.44 8.919C17.63 7.68 18.36 6.83 19.31 6.54" />
        <path
          data-fill="solid"
          d="M17.44 8.919C17.985 8.919 18.258 8.51 18.925 8.51C19.955 8.51 20.47 9.59 20.47 11.05C20.47 13.124 19.47 14.35 17.44 14.35C15.41 14.35 14.41 13.124 14.41 11.05C14.41 9.59 14.925 8.51 15.955 8.51C16.622 8.51 16.895 8.919 17.44 8.919Z"
        />
      </g>
      <g data-part="bowl">
        <path data-fill="hole" stroke="none" d="M1.78 11.53H22.22V14.23H1.78Z" />
        <path
          data-fill="surface"
          d="M3.9 14.08C3.01 14.08 2.62 14.59 2.79 15.53C3.538 19.666 6.97 20.95 12 20.95C17.03 20.95 20.462 19.666 21.21 15.53C21.38 14.59 20.99 14.08 20.1 14.08Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Salad plate. */
export function SaladIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad-2">
      <g data-part="plate">
        <path data-fill="solid" d="M2.52 12A9.48 9.48 0 1 1 21.48 12A9.48 9.48 0 1 1 2.52 12Z" />
        <g data-part="lettuce">
          <path
            data-fill="hole"
            d="M13.24 6.77C13.1 10.91 10.7 13.11 6.88 13.28Q6.16 13.3 6.11 12.51C5.83 8.21 7.82 5.9 12.52 6.03Q13.25 6.05 13.24 6.77Z"
          />
          <path d="M5.83 13.49L9.08 10.08" />
        </g>
        <path
          data-part="tomato"
          data-fill="hole"
          d="M12.89 14.67A2.28 2.28 0 1 1 17.45 14.67A2.28 2.28 0 1 1 12.89 14.67Z"
        />
        <path data-part="seed" data-fill="cutout" d="M8.16 16.26L9.26 17.21" />
        <path data-part="sprout" data-fill="cutout" d="M16.57 8.61L16.98 9.09" />
      </g>
    </AnimatedIcon>
  );
}

/** Fork. */
export function SaladIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad-3">
      <g data-part="leaf">
        <path
          data-fill="solid"
          d="M13.33 18.34C9.28 10.72 13.06 5.64 19.76 4.8Q20.54 4.71 20.68 5.52C22.06 13.31 19.96 17.77 13.33 18.34Z"
        />
        <path data-part="rib" data-fill="cutout" d="M14.61 15.05Q15.14 12.71 16.83 10.12" />
        <path data-part="vein" data-fill="cutout" d="M15.14 13.41L17.61 12.79" />
      </g>
      <path
        data-part="dew"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M18.12 14.16C17.45 14.96 16.44 16.21 16.44 17.11A1.68 1.68 0 1 0 19.8 17.11C19.8 16.21 18.79 14.96 18.12 14.16Z"
      />
      <g data-part="fork">
        <path
          data-part="edge"
          opacity="0"
          data-fill="paper"
          stroke="none"
          d="M5.4 3.5C5.4 1.08 9.71 1.08 9.96 3.17C10.49 6.87 10.99 10.22 7.63 12.27L8.31 19.51H5.4Z"
        />
        <path d="M2.7 3.5Q2.41 5.22 2.41 7.39C2.41 11.87 8.39 11.87 8.39 7.39Q8.39 5.22 8.1 3.5M5.4 3.06V10.75" />
        <path
          data-fill="always"
          stroke="none"
          d="M4.52 10.63Q4.55 14.3 3.93 19.95C3.64 22.3 7.14 22.3 6.87 19.95Q6.26 14.3 6.28 10.63Z"
        />
      </g>
    </AnimatedIcon>
  );
}
