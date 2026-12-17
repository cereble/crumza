import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crown, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CrownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crown">
      <g data-part="tw-1">
        <path d="M2.6 3v2.4M1.4 4.2h2.4" />
      </g>
      <g data-part="tw-2">
        <path d="M12 0v2.6M10.7 1.3h2.6" />
      </g>
      <g data-part="tw-3">
        <path d="M21.4 3v2.4M20.2 4.2h2.4" />
      </g>
      <g data-part="base">
        <path d="M6 20.5h12" />
      </g>
      <g data-part="crown">
        <path data-fill="solid" d="M3.5 8 8 12l4-7 4 7 4.5-4L18 17H6z" />
      </g>
    </AnimatedIcon>
  );
}

/** Crown 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CrownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crown-3">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="burst">
        <path d="M16.13 2.02L16.97 -0.01" />
        <path d="M21.98 7.87L24.01 7.03" />
        <path d="M21.98 16.13L24.01 16.97" />
        <path d="M16.13 21.98L16.97 24.01" />
        <path d="M7.87 21.98L7.03 24.01" />
        <path d="M2.02 16.13L-0.01 16.97" />
        <path d="M2.02 7.87L-0.01 7.03" />
        <path d="M7.87 2.02L7.03 -0.01" />
      </g>
      <g data-part="toss">
        <g data-part="coin">
          <circle data-fill="solid" cx="12" cy="12" r="9" />
          <g data-part="crown">
            <path data-fill="hole" d="M7.5 9.5 10 12l2-4 2 4 2.5-2.5-1.25 6h-6.5z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
