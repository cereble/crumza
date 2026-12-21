import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pie segments. */
export function PieSegmentsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pie-segments">
      <g data-part="quarter">
        <path
          data-fill="solid"
          d="M10.47 3.59Q10.47 2.55 9.43 2.73A8.33 8.33 0 0 0 2.73 9.43Q2.55 10.47 3.59 10.47H9.25Q10.47 10.47 10.47 9.25Z"
        />
      </g>
      <g data-part="body">
        <path
          data-fill="solid"
          d="M13.7 4.39Q13.7 3.54 14.55 3.65A8.99 8.99 0 1 1 3.65 14.55Q3.54 13.7 4.39 13.7H12.4Q13.7 13.7 13.7 12.4Z"
        />
        <g data-part="split">
          <path data-fill="cutout" d="M13.36 13.36L18.37 18.37" />
          <path
            stroke="none"
            data-fill="hole"
            d="M12.6 11.4L20.08 18.88L18.88 20.08L11.4 12.6A.85 .85 0 0 1 12.6 11.4Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
