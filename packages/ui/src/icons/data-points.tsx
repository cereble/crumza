import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Data points. */
export function DataPointsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="data-points">
      <path d="M2.24 20.45h19.52" />
      <g data-part="rise">
        <path strokeLinecap="butt" d="M3.75 15.25 9.25 8.6" />
      </g>
      <g data-part="dip">
        <path strokeLinecap="butt" d="M9.25 8.6 14.75 13.46" />
      </g>
      <g data-part="climb">
        <path strokeLinecap="butt" d="M14.75 13.46 20.25 5.99" />
      </g>
      <g data-part="first">
        <path
          data-fill="surface"
          d="M3.75 13.5c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="surface"
          d="M9.25 6.85c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="third">
        <path
          data-fill="surface"
          d="M14.75 11.71c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="last">
        <path
          data-fill="surface"
          d="M20.25 4.24c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
    </AnimatedIcon>
  );
}
