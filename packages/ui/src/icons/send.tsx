import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Send. */
export function SendIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send">
      <g data-part="plane">
        <path
          data-fill="solid"
          d="M5.1 7.46L16.97 3.88C19.7 3.06 20.94 4.3 20.12 7.03L16.54 18.9C15.77 21.46 14.34 21.54 13.27 19.1L11.25 14.5Q10.72 13.28 9.5 12.75L4.9 10.73C2.46 9.66 2.54 8.23 5.1 7.46Z"
        />
        <path data-fill="cutout" d="M10.59 13.41L16 8" />
        <path data-fill="hole" stroke="none" d="M8.54 14.26L10.08 12.72L11.28 13.92L9.74 15.46Z" />
      </g>
      <g data-part="check" opacity="0">
        <path data-part="tail" d="M3.19 18.54L5.32 20.67" />
        <path data-part="receipt" d="M5.32 20.67L9.18 16.81" />
      </g>
    </AnimatedIcon>
  );
}

/** Paper dart. */
export function SendIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-2">
      <g data-part="dart">
        <path
          data-fill="solid"
          d="M7.25 4.47L18.25 9.77C21.33 11.25 21.33 12.75 18.25 14.23L7.25 19.53C4.32 20.94 3.04 19.59 4.63 16.8L6.66 13.23Q7.36 12 6.66 10.77L4.63 7.2C3.04 4.41 4.32 3.06 7.25 4.47Z"
        />
        <path data-fill="cutout" d="M7.04 12H14.95" />
        <path data-fill="hole" stroke="none" d="M5.46 11.15H7.26V12.85H5.46Z" />
      </g>
      <path data-part="slipstream" opacity="0" d="M2.68 15.82Q4.67 15.82 6.25 14.41" />
      <path data-part="wake" opacity="0" d="M3.36 20.02Q4.38 19.71 5.35 18.65" />
    </AnimatedIcon>
  );
}

/** Send in circle. */
export function SendIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-3">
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
