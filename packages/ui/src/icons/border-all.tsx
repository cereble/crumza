import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border all. */
export function BorderAllIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-all">
      <path
        data-part="frame"
        data-fill="solid"
        d="M7.65 3.8H16.35C19.353 3.8 20.2 4.647 20.2 7.65V16.35C20.2 19.353 19.353 20.2 16.35 20.2H7.65C4.647 20.2 3.8 19.353 3.8 16.35V7.65C3.8 4.647 4.647 3.8 7.65 3.8Z"
      />
      <g data-part="vertical" data-fill="ink">
        <path data-fill="cutout" strokeLinecap="butt" d="M12 3.8V20.2" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M12 2.7V4.19M12 19.81V21.3" />
      </g>
      <g data-part="horizontal" data-fill="ink">
        <path data-fill="cutout" strokeLinecap="butt" d="M3.8 12H20.2" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M2.7 12H4.19M19.81 12H21.3" />
      </g>
    </AnimatedIcon>
  );
}
