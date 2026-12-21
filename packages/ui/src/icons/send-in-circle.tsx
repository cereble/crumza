import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Send in circle. */
export function SendInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-in-circle">
      <circle data-fill="solid" cx="12" cy="12" r="10" />
      <g data-part="flight">
        <path
          data-part="wings"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.25 7.73L16.56 10.73C18.61 11.57 18.61 12.43 16.56 13.27L9.25 16.27C7.41 17.02 6.58 16.1 7.51 14.44L8.25 13.13Q8.42 12.81 8.78 12.77L12.03 12.44C12.89 12.35 12.89 11.65 12.03 11.56L8.78 11.23Q8.42 11.19 8.25 10.87L7.51 9.56C6.58 7.9 7.41 6.98 9.25 7.73Z"
        />
        <path data-part="stem" data-fill="cutout" opacity="0" d="M10.2 12H18.02" />
        <path data-part="tick" data-fill="cutout" opacity="0" d="M10.2 12H14.3" />
      </g>
    </AnimatedIcon>
  );
}
