import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paint can. */
export function PaintCanIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paint-can">
      <path
        data-part="stirrer"
        data-fill="solid"
        d="M10.75 12.58L15.83 4.42C16.71 3.05 17.69 2.61 19.06 3.58C20.49 4.5 20.27 5.37 19.21 6.62L12.83 14.04Z"
      />
      <g data-part="bucket">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M4.71 9.57H19.29L18.94 16.98C18.81 20.22 17.76 21.15 14.49 21.15H9.51C6.24 21.15 5.19 20.22 5.06 16.98Z"
        />
        <path d="M3.27 9.57H20.73" />
      </g>
      <g data-part="paint">
        <path
          data-fill="cutout"
          d="M4.91 12.79H6.5C7.67 12.79 7.92 13.26 7.92 14.74V15.04C7.92 16.41 8.43 17.11 9.85 17.11S11.86 16.58 11.86 14.76V14.21C11.86 12.97 12.37 12.68 13.61 12.68C15.28 12.68 15.04 14.5 16.85 14.5H19.09"
        />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M3.48 12.79H4.95M19.04 14.5H20.51" />
      </g>
    </AnimatedIcon>
  );
}
