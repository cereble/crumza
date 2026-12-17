import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bell, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BellIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell">
      <g data-part="wave-l">
        <path d="M3.7 7.6c-1 1.8-1 4.2 0 6" />
      </g>
      <g data-part="wave-r">
        <path d="M20.3 7.6c1 1.8 1 4.2 0 6" />
      </g>
      <g data-part="bell">
        <path d="M12 3.25v1.5" />
        <path
          data-fill="solid"
          d="M6.5 16.25V11a5.5 5.5 0 0 1 11 0v5.25l1.4 1.9a.4.4 0 0 1-.3.6H5.4a.4.4 0 0 1-.3-.6z"
        />
        <g data-part="clapper">
          <path data-fill="solid" d="M10 20.4a2.1 2.1 0 0 0 4 0" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bell 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BellIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell-2">
      <g data-part="ding">
        <path d="M3.77 6.25L1.61 5" />
        <path d="M7.25 2.77L6 0.61" />
        <path d="M12 1.5L12 -1" />
        <path d="M16.75 2.77L18 0.61" />
        <path d="M20.23 6.25L22.39 5" />
      </g>
      <g data-part="bell">
        <g data-part="btn">
          <path d="M12 9V6.4" />
          <path d="M10.2 6h3.6" />
        </g>
        <g data-part="dome">
          <path data-fill="solid" d="M4 17a8 8 0 0 1 16 0z" />
        </g>
      </g>
      <g data-part="base">
        <path d="M3 20.5h18" />
      </g>
    </AnimatedIcon>
  );
}
