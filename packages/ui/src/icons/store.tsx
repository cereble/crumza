import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Store. */
export function StoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="store">
      <path
        data-fill="solid"
        d="M4.36 7.5H19.64V16.34C19.64 19.81 18.55 20.9 15.08 20.9H8.92C5.45 20.9 4.36 19.81 4.36 16.34Z"
      />
      <path
        data-fill="hole"
        d="M9.39 20.09V17.46C9.39 15.67 9.98 15.08 11.77 15.08H12.23C14.02 15.08 14.61 15.67 14.61 17.46V20.09"
      />
      <path data-fill="hole" stroke="none" d="M8.54 19.73H15.46V20.94H8.54Z" />
      <path
        data-part="cover"
        opacity="0"
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        stroke="none"
        d="M7.97 1.11H16.03V8.22H7.97Z"
      />
      <path data-part="bar" d="M7.59 8.07H16.41" />
      <path data-part="slats" data-fill="cutout" d="M7.14 4.28H16.86M7.14 7.57H16.86" />
      <g data-part="shade">
        <path
          data-fill="hole"
          stroke="none"
          d="M2.72 8.18H21.28V10.4C21.28 14.03 15.09 14.03 15.09 10.4C15.09 14.03 8.91 14.03 8.91 10.4C8.91 14.03 2.72 14.03 2.72 10.4Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M2.72 8.18C2.89 7.46 3.6 6.3 4.24 4.9C4.91 3.4 5.61 3.05 7.97 3.05H16.03C18.39 3.05 19.09 3.4 19.76 4.9C20.4 6.3 21.11 7.46 21.28 8.18C21.28 11.95 15.09 11.95 15.09 8.18C15.09 11.95 8.91 11.95 8.91 8.18C8.91 11.95 2.72 11.95 2.72 8.18Z"
        />
        <path data-fill="cutout" d="M8.91 8.18 9.8 3.91M15.09 8.18 14.2 3.91" />
      </g>
    </AnimatedIcon>
  );
}
