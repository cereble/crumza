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

/** Admission. */
export function TicketIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket-2">
      <path
        data-part="ticket"
        data-fill="solid"
        d="M3.87 9.36L15.75 4.32C17.69 3.49 18.81 3.66 19.74 5.86Q19.93 6.3 19.48 6.66C17.89 7.89 19.05 10.62 21.03 10.33Q21.61 10.26 21.8 10.7C22.73 12.9 22.07 13.82 20.13 14.64L8.25 19.68C6.31 20.51 5.19 20.34 4.26 18.14Q4.07 17.7 4.52 17.34C6.11 16.11 4.95 13.38 2.97 13.67Q2.39 13.74 2.2 13.3C1.27 11.1 1.93 10.18 3.87 9.36Z"
      />
      <g data-part="star">
        <path
          data-fill="paper"
          stroke="none"
          d="M9.47 8.52C11.79 6.84 12.21 6.84 14.53 8.52C16.84 10.21 16.97 10.61 16.09 13.33C15.2 16.05 14.86 16.3 12 16.3C9.14 16.3 8.8 16.05 7.91 13.33C7.03 10.61 7.16 10.21 9.47 8.52Z"
        />
        <path
          data-fill="solid"
          d="M11.8 9.2Q12 8.81 12.2 9.2L12.78 10.32Q12.96 10.67 13.36 10.74L14.6 10.94Q15.03 11.01 14.72 11.33L13.84 12.22Q13.56 12.51 13.62 12.9L13.81 14.15Q13.88 14.58 13.48 14.38L12.36 13.82Q12 13.64 11.64 13.82L10.52 14.38Q10.12 14.58 10.19 14.15L10.38 12.9Q10.44 12.51 10.16 12.22L9.28 11.33Q8.97 11.01 9.4 10.94L10.64 10.74Q11.04 10.67 11.22 10.32Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Ticket stub. */
export function TicketIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket-3">
      <g data-part="stub">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M7.47 15.06C7.47 15.84 7.01 16.37 6.24 16.59Q5.86 16.71 5.86 17.1C5.86 19.43 6.8 20.19 9.2 20.19H14.8C17.2 20.19 18.14 19.43 18.14 17.1Q18.14 16.71 17.76 16.59C16.99 16.37 16.53 15.84 16.53 15.06"
        />
        <path data-fill="cutout" d="M10.3 17.68H13.7" />
        <path data-part="top-edge" opacity="0" d="M7.47 15.06H16.53" />
      </g>
      <g data-part="pass">
        <g data-part="gap" opacity="0">
          <path
            data-fill="paper"
            stroke="none"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M13 3.95H14.06C18.28 3.95 19.94 4.23 19.94 8V13.02Q19.94 14.53 18.44 15.19Q18.47 16.92 16.53 16.92H7.47Q5.58 16.92 5.58 15.19L6.33 11.3L13 10Z"
          />
        </g>
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M7.47 15.06C7.47 14.28 7.01 13.75 6.24 13.53Q5.86 13.41 5.86 13.02V8.01C5.86 4.86 6.79 3.93 9.94 3.93H14.06C17.21 3.93 18.14 4.86 18.14 8.01V13.02Q18.14 13.41 17.76 13.53C16.99 13.75 16.53 14.28 16.53 15.06"
        />
        <path data-part="heading" data-fill="cutout" d="M8.99 7.56H15.01" />
        <path data-part="detail" data-fill="cutout" d="M8.99 11.14H13.03" />
        <path data-part="bottom-edge" opacity="0" d="M7.47 15.06H16.53" />
        <g data-part="perforation">
          <path data-fill="solid" stroke="none" d="M7.41 14.48H16.59V15.64H7.41Z" />
          <path data-fill="cutout" d="M10.21 15.06h.08M13.71 15.06h.08" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
