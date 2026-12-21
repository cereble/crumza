import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bullseye. */
export function BullseyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bullseye">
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
