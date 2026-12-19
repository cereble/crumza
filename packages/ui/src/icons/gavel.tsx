import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gavel. */
export function GavelIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gavel">
      <g data-part="gavel">
        <path
          data-fill="solid"
          d="M9.761 10.516C7.64 12.637 5.441 14.412 3.531 16.321C2.068 17.785 1.863 18.655 2.994 19.786C4.125 20.917 4.995 20.712 6.459 19.249C8.368 17.339 10.143 15.14 12.264 13.019Z"
        />
        <path
          data-fill="solid"
          d="M6.982 7.001L10.687 3.296C11.402 2.582 12.024 2.511 12.696 3.183C13.389 3.876 12.667 4.541 13.36 5.234L17.546 9.42C18.239 10.113 18.904 9.391 19.597 10.084C20.269 10.756 20.198 11.378 19.484 12.093L15.779 15.798C15.064 16.512 14.442 16.583 13.77 15.911C13.077 15.218 13.799 14.553 13.106 13.86L8.92 9.674C8.227 8.981 7.562 9.703 6.869 9.01C6.197 8.338 6.268 7.716 6.982 7.001Z"
        />
      </g>
      <path
        data-part="block"
        data-fill="always"
        stroke="none"
        d="M11.22 20.98Q11.89 19.08 13.86 19.08H19.94Q21.91 19.08 22.58 20.98Q22.92 21.9 21.87 21.9H11.93Q10.88 21.9 11.22 20.98Z"
      />
    </AnimatedIcon>
  );
}
