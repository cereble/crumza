import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Measure. */
export function MeasureIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="measure">
      <g data-part="measure">
        <path data-fill="ink" d="M6.41 6.06H17.59" />
        <g data-part="start">
          <path data-fill="ink" d="M5.72 3.94V8.79" />
        </g>
        <g data-part="end">
          <path data-fill="ink" d="M18.28 3.94V8.79" />
        </g>
      </g>
      <g data-part="ruler">
        <path
          data-fill="solid"
          d="M5.72 12.9H18.28C20.57 12.9 21.31 13.64 21.31 15.93V17.82C21.31 20.11 20.57 20.85 18.28 20.85H5.72C3.43 20.85 2.69 20.11 2.69 17.82V15.93C2.69 13.64 3.43 12.9 5.72 12.9Z"
        />
        <path
          data-fill="cutout"
          d="M5.72 13.84V17.22M8.86 13.84V15.13M12 13.84V17.22M15.14 13.84V15.13M18.28 13.84V17.22"
        />
      </g>
    </AnimatedIcon>
  );
}
