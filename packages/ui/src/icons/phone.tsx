import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Phone, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PhoneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone">
      <g data-part="phone">
        <path
          data-fill="solid"
          d="M7.2 3.5h2.3l1.6 4-2 1.3a10.5 10.5 0 0 0 6.1 6.1l1.3-2 4 1.6v2.3a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2z"
        />
      </g>
      <g data-part="wave-1">
        <path d="M15 7a2.5 2.5 0 0 1 2 2" />
      </g>
      <g data-part="wave-2">
        <path d="M15 3.5a6 6 0 0 1 5.5 5.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Phone 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PhoneIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-2">
      <g data-part="buzz-l">
        <path d="M3.6 8.5c-1 2.2-1 4.8 0 7" />
      </g>
      <g data-part="buzz-r">
        <path d="M20.4 8.5c1 2.2 1 4.8 0 7" />
      </g>
      <g data-part="jump">
        <g data-part="phone">
          <rect data-fill="solid" x="6.5" y="2.5" width="11" height="19" rx="2.8" />
          <path data-fill="cutout" d="M10.5 5.5h3" />
          <path data-fill="cutout" d="M12 18.2h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Phone 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PhoneIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-3">
      <g data-part="wave-1">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="wave-2">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="coin">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="handset">
          <path
            data-fill="hole"
            d="M9.12 6.9h1.38l.96 2.4-1.2.78a6.3 6.3 0 0 0 3.66 3.66l.78-1.2 2.4.96v1.38a1.2 1.2 0 0 1-1.32 1.2A9.48 9.48 0 0 1 7.92 8.22a1.2 1.2 0 0 1 1.2-1.32z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
