import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Checkbox. */
export function CheckboxIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="checkbox">
      <g data-part="box">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <path
          data-part="mark"
          data-fill="cutout"
          d="M7.2 12.25L9.58 14.63Q10.13 15.18 10.55 15.18Q10.97 15.18 11.52 14.63L16.8 9.35"
        />
        <path
          data-part="pointer"
          opacity="0"
          data-fill="always"
          stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M13.55 15.03A1.18 1.18 0 0 1 15.03 13.55L21.55 15.54Q23.25 16.19 21.67 17.09L20.67 17.76L22 19.09A1.2 1.2 0 0 1 22 20.79L20.79 22A1.2 1.2 0 0 1 19.09 22L17.76 20.67L17.09 21.67Q16.19 23.25 15.54 21.55Z"
        />
      </g>
    </AnimatedIcon>
  );
}
