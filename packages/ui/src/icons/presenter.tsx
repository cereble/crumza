import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Presenter. */
export function PresenterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presenter">
      <path data-fill="ink" d="M8 8.35V20.96M5.05 20.96H10.95" />
      <g data-part="board">
        <path
          data-fill="surface"
          d="M5.86 3.94H10.14C12.63 3.94 13.44 4.75 13.44 7.24V9.46C13.44 11.95 12.63 12.76 10.14 12.76H5.86C3.37 12.76 2.56 11.95 2.56 9.46V7.24C2.56 4.75 3.37 3.94 5.86 3.94Z"
        />
        <path data-fill="cutout" d="M5.46 6.85H8.1M5.46 9.85H10.54" />
      </g>
      <path data-part="gesture" d="M15.81 17.31C14.29 17.54 13.34 17.05 12.75 16.18" />
      <path
        data-fill="solid"
        d="M15.73 19.31C15.73 16.96 16.77 16.01 18.79 16.01C20.81 16.01 21.85 16.96 21.85 19.31C21.85 20.64 21.56 20.96 20.32 20.96H17.26C16.02 20.96 15.73 20.64 15.73 19.31Z"
      />
      <circle data-part="speaker" data-fill="solid" cx="19" cy="10.32" r="2.25" />
    </AnimatedIcon>
  );
}
