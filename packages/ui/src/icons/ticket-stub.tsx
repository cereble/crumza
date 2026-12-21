import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ticket stub. */
export function TicketStubIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ticket-stub">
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
