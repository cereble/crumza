import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Add in circle. */
export function AddInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="add-in-circle">
      <g data-part="button">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="pair">
          <g data-part="left">
            <path data-fill="cutout" d="M12 12H7.6" />
            <path data-fill="cutout" data-part="upper" d="M12 12V7.6" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M12 12h4.4" />
            <path data-fill="cutout" data-part="lower" d="M12 12v4.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
