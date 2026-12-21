import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Train. */
export function TrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train">
      <g data-part="cab">
        <g data-part="left-track">
          <path data-fill="ink" d="M8.36 17.94 4.97 21.41" />
        </g>
        <g data-part="right-track">
          <path data-fill="ink" d="M15.64 17.94 19.03 21.41" />
        </g>
        <path
          data-fill="solid"
          d="M12 2.31C18.28 2.31 20.27 4.04 20.27 8.94V12.51C20.27 16.42 18.46 17.84 14.77 17.84H9.23C5.54 17.84 3.73 16.42 3.73 12.51V8.94C3.73 4.04 5.72 2.31 12 2.31Z"
        />
        <path
          data-fill="hole"
          d="M9.86 6.19H14.14C15.33 6.19 15.91 6.62 16.06 7.72L16.2 8.73C16.35 9.82 15.86 10.29 14.69 10.29H9.31C8.14 10.29 7.65 9.82 7.8 8.73L7.94 7.72C8.09 6.62 8.67 6.19 9.86 6.19Z"
        />
        <path data-fill="cutout" d="M8.06 14.07l1.38 .16M15.94 14.07l-1.38 .16" />
      </g>
    </AnimatedIcon>
  );
}
