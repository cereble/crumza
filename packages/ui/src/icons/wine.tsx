import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wine. */
export function WineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine">
      <g data-part="orbit">
        <g data-part="rise">
          <g data-part="glass">
            <path
              data-fill="solid"
              d="M9.09 3.22H14.91C16.35 3.22 16.78 3.46 17.17 4.56C17.82 6.4 18.26 7.85 18.26 8.81C18.26 12.2 15.97 14.87 12 14.87C8.03 14.87 5.74 12.2 5.74 8.81C5.74 7.85 6.18 6.4 6.83 4.56C7.22 3.46 7.65 3.22 9.09 3.22Z"
            />
            <path d="M12 14.87V20.52M8.73 20.77Q12 20.27 15.27 20.77" />
            <g data-part="swirl">
              <path data-fill="cutout" pathLength="1" d="M6.28 8.16C9.89 5.06 13.84 10.59 17.72 8.02" />
              <path data-part="gleam" data-fill="cutout" d="M9.31 10.53Q9.67 11.42 10.58 11.62" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bottle. */
export function WineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine-2">
      <g data-part="tilt">
        <path
          data-part="cork"
          data-fill="always"
          d="M15.34 5.16L15.83 4.02Q16.31 3.23 17.02 3.71L17.81 4.24Q18.52 4.72 17.97 5.46L17.1 6.34Z"
        />
        <g data-part="bottle">
          <path
            data-fill="solid"
            d="M14.32 5.17L17.47 7.29L15.37 10.4C14.16 12.19 16.56 13.98 15.15 16.08L12.55 19.92C11.19 21.95 10.28 21.95 8.32 20.63L5.38 18.65C3.42 17.32 3.08 16.48 4.45 14.46L7.04 10.61C8.45 8.51 11.01 10.07 12.22 8.28Z"
          />
          <path data-fill="cutout" pathLength="1" d="M6.78 11.63C9.19 13.64 12.68 13.89 14.77 16.01" />
          <path data-fill="cutout" pathLength="1" d="M4.99 14.28C7.4 16.29 10.89 16.55 12.98 18.67" />
        </g>
      </g>
      <path data-part="spray" opacity="0" pathLength="1" d="M13.82 3.04Q10.52 1.48 8.01 4.58" />
      <path data-part="drop" opacity="0" d="M5.99 6.95L5.77 7.28" />
      <path data-part="fizz" opacity="0" pathLength="1" d="M20.47 8.89Q22.21 10.18 21.15 12.52" />
    </AnimatedIcon>
  );
}

/** Toast. */
export function WineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine-3">
      <g data-part="left">
        <path
          data-fill="solid"
          d="M3.45 5.2L10.03 5.89Q10.08 7.77 9.69 10.42C9.3 13.09 7.95 14.09 5.86 13.87C3.77 13.65 2.66 12.39 2.83 9.7Q3 7.03 3.45 5.2Z"
        />
        <path d="M5.86 13.87L5.2 20.19M3.14 20.19Q5.21 20.03 7.21 20.61" />
        <path data-part="left-level" data-fill="cutout" d="M4.06 9.6C5.49 10.41 7.1 8.67 8.56 9.61" />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M20.55 5.2L13.97 5.89Q13.92 7.77 14.31 10.42C14.7 13.09 16.05 14.09 18.14 13.87C20.23 13.65 21.34 12.39 21.17 9.7Q21 7.03 20.55 5.2Z"
        />
        <path d="M18.14 13.87L18.8 20.19M20.86 20.19Q18.79 20.03 16.79 20.61" />
        <path data-part="right-level" data-fill="cutout" d="M19.94 9.6C18.51 10.41 16.9 8.67 15.44 9.61" />
      </g>
      <path
        data-part="chime"
        opacity="0"
        d="M12 1.62C12.49 2.57 12.79 2.85 13.93 3.36C12.79 3.87 12.49 4.15 12 5.1C11.51 4.15 11.21 3.87 10.07 3.36C11.21 2.85 11.51 2.57 12 1.62Z"
        stroke="none"
        fill="currentColor"
      />
    </AnimatedIcon>
  );
}
