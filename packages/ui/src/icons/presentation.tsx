import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Presentation. */
export function PresentationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation">
      <path data-part="post" data-fill="ink" d="M12 6V16.25" />
      <path data-part="left" data-fill="ink" d="M12 16.25L7.75 21.37" />
      <path data-part="right" data-fill="ink" d="M12 16.25L16.25 21.37" />
      <g data-part="canvas">
        <path
          data-fill="surface"
          d="M3.91 2.75V11.21C3.91 14.22 4.95 15.26 8.12 15.26H15.88C19.05 15.26 20.09 14.22 20.09 11.21V2.75"
        />
        <path
          data-fill="cutout"
          d="M7.27 11.52L9.54 9.25C10.21 8.58 10.6 8.58 11.27 9.25L12.16 10.14C12.81 10.79 13.25 10.79 13.9 10.14L16.73 7.31"
        />
      </g>
      <path data-fill="surface" stroke="none" d="M5 3H19V5.28H5Z" />
      <path data-fill="paper" stroke="none" d="M1 0H23V3.1H1Z" />
      <path d="M2.39 3.1H21.61" />
    </AnimatedIcon>
  );
}
