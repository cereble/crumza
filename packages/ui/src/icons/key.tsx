import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Key, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function KeyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key">
      <g data-part="whoosh">
        <path d="M1.5 9h-3M1.5 15h-3" />
      </g>
      <g data-part="click">
        <path d="M24.49 10.47L25.77 8.94" />
        <path d="M25.2 12L27.2 12" />
        <path d="M24.49 13.53L25.77 15.06" />
      </g>
      <g data-part="key">
        <circle data-fill="solid" cx="6.5" cy="12" r="4" />
        <path data-fill="cutout" d="M6.5 12h.01" />
        <path d="M10.5 12h11" />
        <path d="M21.5 12v3M18 12v2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Key 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function KeyIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key-2">
      <g data-part="jingle">
        <path d="M10.77 0.97L9.55 -0.06" />
        <path d="M12 0.4L12 -1.2" />
        <path d="M13.23 0.97L14.45 -0.06" />
      </g>
      <g data-part="glint-l">
        <path d="M2.5 10.4v2.2M1.4 11.5h2.2" />
      </g>
      <g data-part="glint-r">
        <path d="M21.5 10.4v2.2M20.4 11.5h2.2" />
      </g>
      <g data-part="ring">
        <path d="M10.8 7.2a2.5 2.5 0 1 1 2.4 0" />
        <g data-part="fob">
          <rect data-fill="solid" x="7.5" y="7.5" width="9" height="6" rx="2.5" />
          <path data-fill="cutout" d="M12 10.5h.01" />
          <path d="M12 13.5v8" />
          <path d="M12 16.5h2.5M12 19.5h2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
