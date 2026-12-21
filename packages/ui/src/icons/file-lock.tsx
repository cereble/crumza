import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File lock. */
export function FileLockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock">
      <g data-part="page">
        <path
          data-fill="solid"
          d="M9.08 2.38H13.24C14.91 2.38 15.43 2.74 16.59 3.9L18.48 5.79C19.75 7.06 20 7.59 20 9.85V15.91C20 20.27 18.7 21.62 14.92 21.62H9.08C5.3 21.62 4 20.27 4 15.91V8.09C4 3.73 5.3 2.38 9.08 2.38Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M14.55 2.59V5.03C14.55 6.63 15.17 7.12 16.77 7.12H19.52" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M14.55 3V1.5M19.1 7.12H20.9" />
        <g data-part="seal">
          <g data-part="shackle">
            <path data-fill="cutout" d="M9.53 12.63V11.99C9.53 9.99 10.25 9.14 12 9.14S14.47 9.99 14.47 11.99V12.63" />
          </g>
          <path
            data-fill="hole"
            d="M10.86 12.89H13.14C15.47 12.89 16.23 13.57 16.23 15.61V15.77C16.23 17.81 15.47 18.49 13.14 18.49H10.86C8.53 18.49 7.77 17.81 7.77 15.77V15.61C7.77 13.57 8.53 12.89 10.86 12.89Z"
          />
          <g data-part="latch">
            <path d="M11.73 15.69h.54" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
