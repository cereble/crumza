import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ticket, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TicketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket">
      <g data-part="spark">
        <path d="M3.5 1.2v2.6M2.2 2.5h2.6" />
        <path d="M21 20.4v2.2M19.9 21.5h2.2" />
      </g>
      <g data-part="toss">
        <g data-part="ticket">
          <path
            data-fill="solid"
            d="M2.500 9.500a2.500 2.500 0 0 1 0 5V17a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-2.500a2.500 2.500 0 0 1 0-5V7a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2z"
          />
          <g data-part="p1">
            <path data-fill="cutout" d="M15 8.5h.01" />
          </g>
          <g data-part="p2">
            <path data-fill="cutout" d="M15 12h.01" />
          </g>
          <g data-part="p3">
            <path data-fill="cutout" d="M15 15.5h.01" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Ticket 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TicketIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket-2">
      <g data-part="flash">
        <path d="M14.3 8.02L15.2 6.46" />
        <path d="M16.6 12L18.4 12" />
        <path d="M14.3 15.98L15.2 17.54" />
        <path d="M9.7 15.98L8.8 17.54" />
        <path d="M7.4 12L5.6 12" />
        <path d="M9.7 8.02L8.8 6.46" />
      </g>
      <g data-part="ticket">
        <path
          data-fill="solid"
          d="M3.54 14.34A2.2 2.2 0 0 1 5.74 18.16L6.24 19.02A2 2 0 0 0 8.97 19.75L20.23 13.25A2 2 0 0 0 20.96 10.52L20.46 9.66A2.2 2.2 0 0 1 18.26 5.84L17.76 4.98A2 2 0 0 0 15.03 4.25L3.77 10.75A2 2 0 0 0 3.04 13.48z"
        />
      </g>
      <g data-part="star">
        <path
          data-fill="hole"
          d="M12 9.2L12.79 11.11L14.85 11.27L13.28 12.62L13.76 14.63L12 13.55L10.24 14.63L10.72 12.62L9.15 11.27L11.21 11.11z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Ticket 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TicketIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket-3">
      <g data-part="rip">
        <path d="M20.73 13.47L22.26 12.19" />
        <path d="M21.1 14.5L23.1 14.5" />
        <path d="M20.73 15.53L22.26 16.81" />
      </g>
      <g data-part="click">
        <path d="M2.500 14.500H.5M21.500 14.500h2" />
      </g>
      <g data-part="main">
        <path
          data-fill="solid"
          d="M7 2.500h10a2 2 0 0 1 2 2V13a1.500 1.500 0 0 0-1.500 1.500h-11A1.500 1.500 0 0 0 5 13V4.500a2 2 0 0 1 2-2z"
        />
        <path data-fill="cutout" d="M8.500 6.500h7M8.500 10h4" />
      </g>
      <g data-part="stub">
        <path
          data-fill="solid"
          d="M6.500 14.500h11A1.500 1.500 0 0 0 19 16v3.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V16a1.500 1.500 0 0 0 1.500-1.500z"
        />
        <path data-fill="cutout" d="M8.500 14.500h.01M12 14.500h.01M15.500 14.500h.01" />
        <path data-fill="cutout" d="M10 18.200h4" />
      </g>
    </AnimatedIcon>
  );
}
