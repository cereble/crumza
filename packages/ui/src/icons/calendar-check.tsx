import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calendar check. */
export function CalendarCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-check">
      <g data-part="book">
        <path
          data-fill="solid"
          d="M3.15 10.17C3.15 6.13 4.34 4.94 8.38 4.94H15.62C19.66 4.94 20.85 6.13 20.85 10.17V15.64C20.85 19.73 19.67 20.91 15.58 20.91H8.42C4.33 20.91 3.15 19.73 3.15 15.64Z"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.9 3.81v2.2a1.91 1.91 0 0 0 3.82 0V3.81ZM14.28 3.81v2.2a1.91 1.91 0 0 0 3.82 0V3.81Z"
        />
        <path data-part="left-tab" d="M7.81 3.01V6.01" />
        <path data-part="right-tab" d="M16.19 3.01V6.01" />
        <path data-fill="cutout" d="M4.18 9.6H19.82" />
        <g data-part="seven">
          <path data-fill="cutout" d="M10.94 17.57 15.59 12.92" />
          <path data-part="arm" data-fill="cutout" d="M10.94 17.57 7.93 14.56" />
        </g>
        <path data-part="one" data-fill="cutout" opacity="0" d="M7.09 13.97 8.27 12.97Q9.03 12.33 9.03 13.26V18.21" />
      </g>
    </AnimatedIcon>
  );
}
