import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Diamond. */
export function DiamondIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="diamond">
      <g data-part="stone">
        <path
          data-fill="solid"
          d="M8.3 3.62H15.7C17.33 3.62 17.93 4.08 18.93 5.34L20.02 6.72C21.62 8.73 21.65 9.34 20.06 11.3L14.48 18.28C12.39 20.9 11.61 20.9 9.52 18.28L3.94 11.3C2.35 9.34 2.38 8.73 3.98 6.72L5.07 5.34C6.07 4.08 6.67 3.62 8.3 3.62Z"
        />
        <path d="M10.27 3.92 9.86 4.98M14.14 4.98 13.73 3.92" />
        <path data-fill="cutout" d="M4.28 9H19.72M9.86 4.98L8.3 9L12 18.85L15.7 9L14.14 4.98" />
      </g>
      <g data-part="left" opacity="0">
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M8.3 4.34H10.12L8.3 9L12 18.95C11.8 19.66 11.48 19.46 10.08 17.83L4.5 10.85C3.07 9.13 3.15 8.92 4.54 7.17L5.63 5.79C6.5 4.69 6.83 4.34 8.3 4.34Z"
        />
      </g>
      <g data-part="table" opacity="0">
        <path data-fill="hole" fill="currentColor" stroke="none" d="M10.12 4.34H13.88L15.7 9L12 18.95L8.3 9Z" />
      </g>
      <g data-part="right" opacity="0">
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M15.7 4.34H13.88L15.7 9L12 18.95C12.2 19.66 12.52 19.46 13.92 17.83L19.5 10.85C20.93 9.13 20.85 8.92 19.46 7.17L18.37 5.79C17.5 4.69 17.17 4.34 15.7 4.34Z"
        />
      </g>
    </AnimatedIcon>
  );
}
