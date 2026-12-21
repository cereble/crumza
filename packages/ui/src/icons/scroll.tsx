import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scroll. */
export function ScrollIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scroll">
      <g data-part="scroll">
        <path data-part="top-edge" d="M5.18 6.9V12.46M18.82 6.9V12.46" />
        <path data-part="bottom-edge" d="M5.18 11.54V17.1M18.82 11.54V17.1" />
        <path data-part="route" d="M8.23 14.26C8.23 10.33 15.77 13.67 15.77 9.74" />
        <path
          data-part="needle"
          data-fill="solid"
          opacity="0"
          d="M9.44 11.7L14.26 9.51Q14.9 9.22 14.61 9.86L12.4 14.6Q12.1 15.24 11.91 14.52L11.37 12.68L9.51 12.15Q8.83 11.96 9.44 11.7Z"
        />
        <g data-part="head">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M5 3.02H16.45C18.2 3.02 18.82 3.64 18.82 5.39V6.84H5C3.51 6.84 2.9 6.36 2.9 4.93S3.51 3.02 5 3.02Z"
          />
        </g>
        <g data-part="foot">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M19 20.98H7.55C5.8 20.98 5.18 20.36 5.18 18.61V17.16H19C20.49 17.16 21.1 17.64 21.1 19.07S20.49 20.98 19 20.98Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
