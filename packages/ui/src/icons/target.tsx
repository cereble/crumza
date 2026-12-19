import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Target. */
export function TargetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target">
      <path
        data-part="ring"
        data-fill="solid"
        d="M12 2.62c5.741 0 9.38 3.639 9.38 9.38s-3.639 9.38 -9.38 9.38 -9.38 -3.639 -9.38 -9.38 3.639 -9.38 9.38 -9.38Z"
      />
      <path
        data-part="inner"
        data-fill="cutout"
        d="M12 6.36c3.452 0 5.64 2.188 5.64 5.64s-2.188 5.64 -5.64 5.64 -5.64 -2.188 -5.64 -5.64 2.188 -5.64 5.64 -5.64Z"
      />
      <path
        data-part="centre"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 10.22c1.107 0 1.78 0.673 1.78 1.78s-0.673 1.78 -1.78 1.78 -1.78 -0.673 -1.78 -1.78 0.673 -1.78 1.78 -1.78Z"
      />
      <path data-part="short" data-fill="cutout" strokeLinecap="butt" transform="scale(0 1)" d="M12 12H14.263" />
      <path data-part="long" data-fill="cutout" strokeLinecap="butt" transform="scale(0 1)" d="M12 12H16.322" />
      <circle data-part="left" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="0.85" />
      <circle data-part="right" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="0.85" />
    </AnimatedIcon>
  );
}

/** Bullseye. */
export function TargetIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target-2">
      <g data-part="board">
        <g data-part="rings">
          <path
            data-fill="solid"
            stroke="none"
            d="M17.397 10.337A7.72 7.72 0 1 1 13.663 6.603L14.264 7.204L11.737 9.731L11.136 9.13A4.53 4.53 0 1 0 14.87 12.864L14.269 12.263L16.796 9.736Z"
          />
          <path d="M17.397 10.337A7.72 7.72 0 1 1 13.663 6.603" />
          <path d="M14.87 12.864A4.53 4.53 0 1 1 11.136 9.13" />
          <g data-part="dart">
            <path d="M10.4 13.6L16.47 7.53" />
            <path
              data-fill="solid"
              d="M16.28 6.28V5.93C16.28 4.88 16.49 4.43 17.28 3.64L18.08 2.84Q18.93 1.99 18.93 3.26V4.06C18.93 4.82 19.18 5.07 19.94 5.07H20.74Q22.01 5.07 21.16 5.92L20.36 6.72C19.57 7.51 19.12 7.72 18.07 7.72H17.72C16.65 7.72 16.28 7.35 16.28 6.28Z"
            />
          </g>
        </g>
        <circle cx="10.4" cy="13.6" fill="currentColor" stroke="none" r="1.62" />
      </g>
    </AnimatedIcon>
  );
}

/** Scope. */
export function TargetIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target-3">
      <g data-part="scope">
        <path
          data-fill="solid"
          stroke="none"
          d="M14.87 4.41C17.73 4.96 19.04 6.27 19.59 9.13L19.59 9.98H17.8C17.13 9.98 16.65 9.75 16.22 9.11Q15.69 8.31 14.89 7.78C14.25 7.35 14.02 6.87 14.02 6.2V4.41ZM19.59 14.87C19.04 17.73 17.73 19.04 14.87 19.59L14.02 19.59V17.8C14.02 17.13 14.25 16.65 14.89 16.22Q15.69 15.69 16.22 14.89C16.65 14.25 17.13 14.02 17.8 14.02H19.59ZM9.13 19.59C6.27 19.04 4.96 17.73 4.41 14.87L4.41 14.02H6.2C6.87 14.02 7.35 14.25 7.78 14.89Q8.31 15.69 9.11 16.22C9.75 16.65 9.98 17.13 9.98 17.8V19.59ZM4.41 9.13C4.96 6.27 6.27 4.96 9.13 4.41L9.98 4.41V6.2C9.98 6.87 9.75 7.35 9.11 7.78Q8.31 8.31 7.78 9.11C7.35 9.75 6.87 9.98 6.2 9.98H4.41Z"
        />
        <path d="M14.87 4.41C17.73 4.96 19.04 6.27 19.59 9.13M19.59 14.87C19.04 17.73 17.73 19.04 14.87 19.59M9.13 19.59C6.27 19.04 4.96 17.73 4.41 14.87M4.41 9.13C4.96 6.27 6.27 4.96 9.13 4.41" />
        <path data-part="vertical" d="M12 2.2V6.28" />
        <g transform="matrix(-1 0 0 1 24 0)">
          <path data-part="horizontal" d="M2.2 12H6.28" />
        </g>
        <g transform="matrix(1 0 0 -1 0 24)">
          <path data-part="vertical" d="M12 2.2V6.28" />
        </g>
        <path data-part="horizontal" d="M2.2 12H6.28" />
        <circle data-part="dot" cx="12" cy="12" r="1.74" fill="currentColor" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}
