import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calendar plus. */
export function CalendarPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-plus">
      <g data-part="page">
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
        <path data-part="upright" data-fill="cutout" d="M12 12.47V18.03" />
        <path data-part="crossbar" data-fill="cutout" d="M9.22 15.25H14.78" />
        <path data-part="first-dot" opacity="0" data-fill="cutout" d="M7.36 13.35h.3" />
        <path data-part="last-dot" opacity="0" data-fill="cutout" d="M7.36 17.15h.3" />
      </g>
    </AnimatedIcon>
  );
}
