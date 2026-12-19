import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Window. */
export function WindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="window">
      <path data-part="back" data-fill="ink" opacity="0" d="M3.62 15.19V9.48C3.62 5.64 4.89 4.37 8.73 4.37H16.86" />
      <g data-part="front">
        <path
          data-fill="solid"
          d="M8.73 4.37H15.27C19.11 4.37 20.38 5.64 20.38 9.48V14.52C20.38 18.36 19.11 19.63 15.27 19.63H8.73C4.89 19.63 3.62 18.36 3.62 14.52V9.48C3.62 5.64 4.89 4.37 8.73 4.37Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M3.62 11.23H20.38" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M2.64 11.23H3.9M20.1 11.23H21.36" />
      </g>
      <path data-part="tab" data-fill="cutout" d="M7.39 7.79h2.68" />
    </AnimatedIcon>
  );
}
