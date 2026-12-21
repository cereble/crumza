import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ticket. */
export function TicketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket">
      <circle data-part="chip" data-fill="always" stroke="none" opacity="0" cx="9.5" cy="14.4" r="1.59" />
      <g data-part="pass">
        <path
          data-fill="solid"
          d="M6.1 5.55H17.9C20.93 5.55 21.38 6.8 21.38 9.11Q21.38 9.73 20.78 9.88C18.82 10.39 18.82 13.61 20.78 14.12Q21.38 14.27 21.38 14.89C21.38 17.2 20.93 18.45 17.9 18.45H6.1C3.07 18.45 2.62 17.2 2.62 14.89Q2.62 14.27 3.22 14.12C5.18 13.61 5.18 10.39 3.22 9.88Q2.62 9.73 2.62 9.11C2.62 6.8 3.07 5.55 6.1 5.55Z"
        />
        <path data-fill="cutout" d="M15.18 8.58V8.9M15.18 11.84V12.16M15.18 15.1V15.42" />
      </g>
      <circle data-part="hole" data-fill="hole" opacity="0" cx="9.5" cy="12" r="1.7" />
      <g data-part="punch" opacity="0">
        <path
          data-fill="paper"
          stroke="none"
          d="M5.63 14.9Q5.63 11.67 7.5 11.21V10.8A3.43 3.43 0 1 1 11.5 10.8V11.21Q13.37 11.67 13.37 14.9V15.9Q13.37 17.6 11.8 17.6H7.2Q5.63 17.6 5.63 15.9Z"
        />
        <path d="M9.5 9.4V12.94" />
        <circle data-fill="surface" cx="9.5" cy="8.03" r="1.54" />
        <path
          data-fill="surface"
          d="M7.43 15.56V14.34Q7.43 12.91 8.89 12.91H10.11Q11.57 12.91 11.57 14.34V15.56Q11.57 15.76 11.37 15.76H7.63Q7.43 15.76 7.43 15.56Z"
        />
      </g>
    </AnimatedIcon>
  );
}
