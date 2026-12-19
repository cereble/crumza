import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Badge check. */
export function BadgeCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="badge-check">
      <path
        data-part="seal"
        data-fill="solid"
        d="M21.78 12C21.78 13.48 20.58 14.385 20.167 15.383S19.962 17.869 18.916 18.916S16.381 19.754 15.383 20.167S13.48 21.78 12 21.78S9.615 20.58 8.617 20.167S6.131 19.962 5.084 18.916S4.246 16.381 3.833 15.383S2.22 13.48 2.22 12S3.42 9.615 3.833 8.617S4.038 6.131 5.084 5.084S7.619 4.246 8.617 3.833S10.52 2.22 12 2.22S14.385 3.42 15.383 3.833S17.869 4.038 18.916 5.084S19.754 7.619 20.167 8.617S21.78 10.52 21.78 12Z"
      />
      <g data-part="pivot">
        <path data-part="hour" data-fill="cutout" d="M11.14 14.02L8.49 11.717" />
        <path data-part="minute" data-fill="cutout" d="M11.14 14.02L15.132 10.55" />
      </g>
    </AnimatedIcon>
  );
}
