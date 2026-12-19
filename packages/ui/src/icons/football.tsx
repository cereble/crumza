import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Football. */
export function FootballIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="football">
      <g data-part="ball">
        <path
          data-fill="solid"
          d="M7.39 7.39C10.96 3.82 17.71 3.46 19.13 4.87 20.54 6.29 20.18 13.04 16.61 16.61 13.04 20.18 6.29 20.54 4.87 19.13 3.46 17.71 3.82 10.96 7.39 7.39Z"
        />
        <path data-fill="cutout" d="M14.93 5.28Q15.98 8.02 18.72 9.07M5.28 14.93Q8.02 15.98 9.07 18.72" />
      </g>
      <path
        data-part="laces"
        data-fill="cutout"
        d="M9.65 14.35L14.35 9.65M9.84 11.95L12.05 14.16M11.95 9.84L14.16 12.05"
      />
    </AnimatedIcon>
  );
}
