import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** First aid kit. */
export function FirstAidKitIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="first-aid-kit">
      <path
        data-part="handle"
        d="M8.42 8.29V6.97C8.42 5.03 9.12 4.38 11.02 4.38H12.98C14.88 4.38 15.58 5.03 15.58 6.97V8.29"
      />
      <g data-part="case">
        <path
          data-fill="solid"
          d="M7.82 8.31H16.18C19.62 8.31 20.77 9.46 20.77 12.9V16.46C20.77 19.9 19.62 21.05 16.18 21.05H7.82C4.38 21.05 3.23 19.9 3.23 16.46V12.9C3.23 9.46 4.38 8.31 7.82 8.31Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M10.84 12.13Q10.84 11.01 12 11.01T13.16 12.13V13.13Q13.16 13.52 13.55 13.52H14.55Q15.67 13.52 15.67 14.68T14.55 15.84H13.55Q13.16 15.84 13.16 16.23V17.23Q13.16 18.35 12 18.35T10.84 17.23V16.23Q10.84 15.84 10.45 15.84H9.45Q8.33 15.84 8.33 14.68T9.45 13.52H10.45Q10.84 13.52 10.84 13.13Z"
        />
      </g>
    </AnimatedIcon>
  );
}
