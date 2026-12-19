import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calendar clock. */
export function CalendarClockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-clock">
      <g data-part="leaf">
        <path
          data-fill="solid"
          stroke="none"
          d="M8.06 20.25C3.91 20.25 2.72 19.05 2.72 14.99V9.75C2.72 5.42 3.91 4.06 7.95 4.06H15.1C18.62 4.06 20.02 5.14 20.29 8.1L19.9 8.86A8.21 8.21 0 0 0 8.82 19.87Z"
        />
        <path d="M8.06 20.25C3.91 20.25 2.72 19.05 2.72 14.99V9.75C2.72 5.42 3.91 4.06 7.95 4.06H15.1C18.62 4.06 20.02 5.14 20.29 8.1" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.12 3v1.75a2.33 2.33 0 0 0 4.66 0V3ZM11.97 3v1.75a2.33 2.33 0 0 0 4.66 0V3Z"
        />
        <path d="M7.45 2.26V4.75M14.3 2.26V4.75" />
        <path data-fill="cutout" d="M3.78 9.13H8.52" />
      </g>
      <circle data-fill="solid" cx="16.26" cy="16.26" r="5.7" />
      <path data-part="minute" data-fill="cutout" d="M16.26 16.26V13.52" />
      <path data-part="hour" data-fill="cutout" d="M16.26 16.26L18.122 17.335" />
    </AnimatedIcon>
  );
}
