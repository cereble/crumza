import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Document. */
export function DocumentIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="document">
      <g data-part="page">
        <path
          data-fill="solid"
          d="M4.37 8.36C4.37 4.05 5.61 2.81 9.92 2.81H14.08C18.39 2.81 19.63 4.05 19.63 8.36V14.83C19.63 15.81 19.41 16.24 18.71 16.94L15.38 20.27C14.68 20.97 14.25 21.19 13.27 21.19H9.92C5.61 21.19 4.37 19.95 4.37 15.64Z"
        />
        <path
          data-fill="cutout"
          strokeLinecap="butt"
          d="M12.36 21.62V18.04C12.36 14.87 13.31 13.92 16.48 13.92H20.06"
        />
        <g data-part="top">
          <path data-fill="cutout" pathLength="1" d="M16 7.23H8" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" pathLength="1" d="M8 11.05H16" />
        </g>
        <g data-part="foot">
          <path data-fill="cutout" pathLength="1" d="M8 14.87H9.82" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
