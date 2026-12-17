import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield alert, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldAlertIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert">
      <g data-part="wave-l">
        <path d="M1.5 7.5a9 9 0 0 0 0 7" />
      </g>
      <g data-part="wave-r">
        <path d="M22.5 7.5a9 9 0 0 1 0 7" />
      </g>
      <g data-part="shield">
        <path data-fill="solid" d="M12 2.5 20 5.5v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" />
        <g data-part="mark">
          <g data-part="stem">
            <path data-fill="cutout" d="M12 7.5v5" />
          </g>
          <g data-part="dot">
            <path data-fill="cutout" d="M12 16.2h.01" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Shield alert 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldAlertIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert-2">
      <g data-part="flash">
        <path d="M23.87 8.17L25.1 7.14" />
        <path d="M24.9 11L26.5 11" />
        <path d="M23.87 13.83L25.1 14.86" />
      </g>
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M9.5 3.5c1.9 1.5 4.1 2.2 6.5 2.2v5.8c0 4.4-2.8 7.4-6.5 9.5C5.8 18.9 3 15.9 3 11.5V5.7c2.4 0 4.6-.7 6.5-2.2z"
        />
      </g>
      <g data-part="stem">
        <path d="M20.5 6v6.5" />
      </g>
      <g data-part="dot">
        <path d="M20.5 16.5h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** Shield alert 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldAlertIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert-3">
      <g data-part="bolt">
        <path d="M22.5 0l-2.5 3" />
      </g>
      <g data-part="chips">
        <path d="M15.5 4.5h.01" />
        <path d="M20.5 11h.01" />
        <path d="M12.5 6h.01" />
      </g>
      <g data-part="main">
        <path data-fill="solid" d="M3 4.5h7l4 5 5 1v1c0 5.5-3.5 8.5-8 10-4.5-1.5-8-4.5-8-10z" />
        <g data-part="mark">
          <path data-fill="cutout" d="M9 9.5v4.5" />
          <path data-fill="cutout" d="M9 17.2h.01" />
        </g>
      </g>
      <g data-part="shard">
        <path data-fill="solid" d="M12.5 2.5h9v6l-5-1z" />
      </g>
    </AnimatedIcon>
  );
}
