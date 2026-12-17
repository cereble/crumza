import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calendar, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalendarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar">
      <g data-part="cal">
        <rect data-fill="solid" x="3.5" y="5" width="17" height="15.5" rx="3.5" />
        <path data-fill="cutout" d="M3.5 10h17" />
        <g data-part="rings">
          <path d="M8 3v3.75M16 3v3.75" />
        </g>
        <g data-part="page">
          <path data-fill="knockout" d="M3.5 10h17v7a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17z" />
        </g>
        <g data-part="day-1">
          <path data-fill="cutout" d="M8 14.75h.01" />
        </g>
        <g data-part="day-2">
          <path data-fill="cutout" d="M12 14.75h.01" />
        </g>
        <g data-part="day-3">
          <path data-fill="cutout" d="M16 14.75h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Calendar 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalendarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-2">
      <g data-part="sparks">
        <path d="M17.4 3.15L18.5 1.24" />
        <path d="M22.8 12.5L25 12.5" />
        <path d="M17.4 21.85L18.5 23.76" />
        <path d="M6.6 21.85L5.5 23.76" />
        <path d="M1.2 12.5L-1 12.5" />
        <path d="M6.6 3.15L5.5 1.24" />
      </g>
      <g data-part="cal">
        <rect data-fill="solid" x="3.5" y="5" width="17" height="15.5" rx="3.5" />
        <path data-fill="cutout" d="M3.5 10h17" />
        <path data-fill="cutout" data-part="tick" pathLength="1" d="M8.6 14.9l2.4 2.4 4.5-4.8" />
      </g>
      <g data-part="ring-l">
        <path d="M8 3v3.75" />
      </g>
      <g data-part="ring-r">
        <path d="M16 3v3.75" />
      </g>
    </AnimatedIcon>
  );
}

/** Calendar 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalendarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-3">
      <g data-part="dust">
        <path d="M5 21c-1.3-.2-2.2.3-2.6 1.3M19 21c1.3-.2 2.2.3 2.6 1.3" />
      </g>
      <g data-part="page-1">
        <rect x="5" y="11" width="14" height="8" rx="2" />
      </g>
      <g data-part="page-2">
        <rect x="5" y="11" width="14" height="8" rx="2" />
      </g>
      <g data-part="jump">
        <g data-part="cal">
          <rect data-fill="solid" x="3.5" y="5" width="17" height="15.5" rx="3.5" />
          <path data-fill="cutout" d="M3.5 10h17" />
          <path d="M8 3v3.75M16 3v3.75" />
          <g data-part="plus">
            <path data-fill="cutout" d="M12 12.4v5.2M9.4 15h5.2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
