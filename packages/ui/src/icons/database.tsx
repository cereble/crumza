import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Database, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DatabaseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="database">
      <g data-part="bit-a">
        <path d="M7.5 1.5h.01" />
      </g>
      <g data-part="bit-b">
        <path d="M10.5 1.5h.01" />
      </g>
      <g data-part="bit-c">
        <path d="M13.5 1.5h.01" />
      </g>
      <g data-part="drum">
        <path data-fill="solid" d="M4 6v12a8 3 0 0 0 16 0V6" />
        <g data-part="band">
          <path data-fill="cutout" d="M4 12a8 3 0 0 0 16 0" />
        </g>
      </g>
      <g data-part="lid">
        <path data-fill="knockout" d="M4 6a8 3 0 0 1 16 0 8 3 0 0 1-16 0z" />
      </g>
    </AnimatedIcon>
  );
}
