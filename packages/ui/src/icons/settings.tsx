import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Settings, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SettingsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="settings">
      <g data-part="sparks">
        <path d="M17.30 2.82L18.20 1.26" />
        <path d="M17.30 21.18L18.20 22.74" />
        <path d="M1.40 12.00L-0.40 12.00" />
      </g>
      <g data-part="gear">
        <path
          data-fill="solid"
          d="M10.09 3.90Q12.00 2.80 13.91 3.90L18.06 6.30Q19.97 7.40 19.97 9.60L19.97 14.40Q19.97 16.60 18.06 17.70L13.91 20.10Q12.00 21.20 10.09 20.10L5.94 17.70Q4.03 16.60 4.03 14.40L4.03 9.60Q4.03 7.40 5.94 6.30z"
        />
      </g>
      <g data-part="hub">
        <circle data-fill="hole" cx="12" cy="12" r="3" />
      </g>
    </AnimatedIcon>
  );
}

/** Settings 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SettingsIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="settings-2">
      <g data-part="rails">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </g>
      <g data-part="k1">
        <path d="M15 3.6v4.8" />
      </g>
      <g data-part="k2">
        <path d="M8 9.6v4.8" />
      </g>
      <g data-part="k3">
        <path d="M13 15.6v4.8" />
      </g>
      <g data-part="zap">
        <path d="M21.5 2.3v2.4M20.3 3.5h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Settings 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SettingsIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="settings-3">
      <g data-part="shock">
        <circle cx="12" cy="12" r="6" />
      </g>
      <g data-part="teeth">
        <path d="M12 5.4L12 3" />
        <path d="M16.67 7.33L18.36 5.64" />
        <path d="M18.6 12L21 12" />
        <path d="M16.67 16.67L18.36 18.36" />
        <path d="M12 18.6L12 21" />
        <path d="M7.33 16.67L5.64 18.36" />
        <path d="M5.4 12L3 12" />
        <path d="M7.33 7.33L5.64 5.64" />
      </g>
      <g data-part="wheel">
        <circle data-fill="solid" cx="12" cy="12" r="6" />
        <g data-part="hub">
          <circle data-fill="hole" cx="12" cy="12" r="2.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
