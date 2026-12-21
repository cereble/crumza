import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Satchel. */
export function SatchelIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="satchel">
      <g data-part="left-sheet" opacity="0">
        <path
          data-fill="solid"
          d="M4.72 12.58C4.72 10.85 5.26 10.31 6.99 10.31H8.69C10.42 10.31 10.96 10.85 10.96 12.58V17.19H4.72Z"
        />
        <path data-fill="cutout" d="M7.08 12.92H8.6" />
      </g>
      <g data-part="right-sheet" opacity="0">
        <path
          data-fill="solid"
          d="M13.04 12.58C13.04 10.85 13.58 10.31 15.31 10.31H17.01C18.74 10.31 19.28 10.85 19.28 12.58V17.19H13.04Z"
        />
        <path data-fill="cutout" d="M15.4 12.92H16.92" />
      </g>
      <g data-part="bag">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M1.84 12.01C1.84 7.5 3.4 5.95 7.91 5.95H16.09C20.6 5.95 22.16 7.5 22.16 12.01V16.9H1.84Z"
        />
        <path
          data-part="handle"
          d="M8.25 8.86V6.69C8.25 4.23 9.02 3.56 11.58 3.56H12.42C14.98 3.56 15.75 4.23 15.75 6.69V8.86"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.64 11.72C3.84 8.68 4.83 7.8 7.91 7.8H16.09C19.17 7.8 20.16 8.68 20.36 11.72L20.67 15.38C20.91 19 19.81 20.08 16.2 20.08H7.8C4.19 20.08 3.09 19 3.33 15.38Z"
        />
        <path data-fill="cutout" d="M4.39 11.6Q12 16.91 19.61 11.6" />
        <path data-part="left-tab" data-fill="cutout" d="M7.77 11.84V16.41" />
        <path data-part="right-tab" data-fill="cutout" d="M16.23 11.84V16.41" />
      </g>
    </AnimatedIcon>
  );
}
