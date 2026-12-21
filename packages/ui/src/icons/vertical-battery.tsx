import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Vertical battery. */
export function VerticalBatteryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="vertical-battery">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M10.25 5.75H13.75C17.1 5.75 18.25 6.9 18.25 10.25V17.25C18.25 20.6 17.1 21.75 13.75 21.75H10.25C6.9 21.75 5.75 20.6 5.75 17.25V10.25C5.75 6.9 6.9 5.75 10.25 5.75Z"
        />
        <path d="M9.75 2.25h4.5" />
      </g>
      <path data-fill="cutout" d="M9.4 13.75h5.2" />
      <g data-part="upper">
        <path data-fill="cutout" d="M9.4 9.75h5.2" />
      </g>
      <g data-part="lower">
        <path data-fill="cutout" d="M14.6 17.75h-5.2" />
      </g>
    </AnimatedIcon>
  );
}
