import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Roller. */
export function RollerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="roller">
      <path
        data-part="coat"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M3.59 7H15.85V9.26C15.85 10.56 15.35 11 14.11 11H9.6C7.87 11 7.76 12.14 7.37 13.29C7.11 14.04 6.66 14.38 5.69 14.38C4.35 14.38 3.59 13.61 3.59 11.98Z"
      />
      <path
        data-part="drop"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M4.18 15.13C4.18 14.33 4.88 13.16 5.41 13.16S6.64 14.33 6.64 15.13C6.64 16 6.16 16.41 5.41 16.41S4.18 16 4.18 15.13Z"
      />
      <g data-part="tool">
        <g data-part="arm">
          <path d="M16.89 6.31H18.38C20.42 6.31 21.13 7.03 21.13 9.03V10.76C21.13 12.84 20.38 13.57 18.29 13.57H13.59C11.93 13.57 11.32 14.2 11.32 15.83" />
          <g data-part="grip">
            <path
              data-fill="solid"
              d="M11.32 15.83C13.06 15.83 13.56 16.4 13.54 18.1L13.49 19.49C13.44 21.08 12.87 21.61 11.32 21.61C9.77 21.61 9.2 21.08 9.15 19.49L9.1 18.1C9.08 16.4 9.58 15.83 11.32 15.83Z"
            />
          </g>
        </g>
      </g>
      <g data-part="roller">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M6.09 3.21H13.6C16.01 3.21 16.89 3.98 16.89 6.31C16.89 8.64 16.01 9.41 13.6 9.41H6.09C3.68 9.41 2.8 8.64 2.8 6.31C2.8 3.98 3.68 3.21 6.09 3.21Z"
        />
        <path data-fill="cutout" d="M6.31 6.31h3.63" />
      </g>
    </AnimatedIcon>
  );
}
