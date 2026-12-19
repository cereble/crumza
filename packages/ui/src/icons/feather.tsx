import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Feather. */
export function FeatherIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="feather">
      <g data-part="swash" opacity="0">
        <path
          stroke="none"
          data-fill="always"
          d="M2.17 21.24C2.17 20.57 2.78 20.39 4.73 20.39Q8.57 20.39 11.37 21.02Q11.83 21.24 11.37 21.46Q8.57 22.09 4.73 22.09C2.78 22.09 2.17 21.91 2.17 21.24Z"
        />
      </g>
      <g data-part="quill">
        <path
          data-fill="solid"
          d="M7.408 16.192C6.298 12.38 6.157 9.75 8.052 7.798C10.421 5.359 13.85 3.683 15.844 4.065C17.626 4.433 18.665 6.632 18.361 9Q18.149 10.118 17.202 10.91L14.232 12.465L15.936 13.377Q17.279 14.085 15.872 15.096C13.617 16.715 11.495 17.295 7.408 16.192Z"
        />
        <path data-fill="ink" d="M4 19.6C6.051 17.549 8.002 16.39 9.94 13.66" />
        <path data-fill="cutout" d="M9.94 13.66Q11.616 11.306 13.61 7.784" />
      </g>
    </AnimatedIcon>
  );
}
