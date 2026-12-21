import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield alert. */
export function ShieldAlertIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert">
      <g data-part="crest">
        <path
          data-fill="solid"
          d="M12 2.62c1.27 0 2.92 1.75 5.74 2.38C19.91 5.48 20.28 6.39 20.28 9.06c0 5.69-2.4 9.39-6.69 11.9-1.09.64-2.09.64-3.18 0C6.12 18.45 3.72 14.75 3.72 9.06c0-2.67.37-3.58 2.54-4.06C9.08 4.37 10.73 2.62 12 2.62Z"
        />
        <g data-part="pivot">
          <g data-part="dial" opacity="0">
            <path data-fill="cutout" d="M7.24 7.73a9.54 9.54 0 0 1 9.52 0" />
          </g>
          <g data-part="mark">
            <path data-fill="cutout" d="M12 8v4.4" />
          </g>
          <g data-part="dot">
            <path data-fill="cutout" d="M11.98 16h.04" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
