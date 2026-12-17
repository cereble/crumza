import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lightbulb, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LightbulbIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb">
      <g data-part="rays">
        <path d="M3.4 8L1 8" />
        <path d="M4.55 3.7L2.47 2.5" />
        <path d="M7.7 0.55L6.5 -1.53" />
        <path d="M12 -0.6L12 -3" />
        <path d="M16.3 0.55L17.5 -1.53" />
        <path d="M19.45 3.7L21.53 2.5" />
        <path d="M20.6 8L23 8" />
      </g>
      <g data-part="bulb">
        <path data-fill="solid" d="M9.5 16c0-1.6-.8-2.8-2-4a6 6 0 1 1 9 0c-1.2 1.2-2 2.4-2 4z" />
      </g>
      <g data-part="base">
        <path d="M9.5 19h5M10.5 21.5h3" />
      </g>
    </AnimatedIcon>
  );
}

/** Lightbulb 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LightbulbIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb-2">
      <g data-part="lamp">
        <g data-part="r1">
          <path d="M4.8 12L2.5 12" />
        </g>
        <g data-part="r2">
          <path d="M6.91 6.91L5.28 5.28" />
        </g>
        <g data-part="r3">
          <path d="M12 4.8L12 2.5" />
        </g>
        <g data-part="r4">
          <path d="M17.09 6.91L18.72 5.28" />
        </g>
        <g data-part="r5">
          <path d="M19.2 12L21.5 12" />
        </g>
        <g data-part="glass">
          <path data-fill="solid" d="M10 18.5c0-1.4-.5-2.5-1.5-3.7a4.5 4.5 0 1 1 7 0c-1 1.2-1.5 2.3-1.5 3.7z" />
        </g>
        <path d="M10 21.5h4" />
      </g>
    </AnimatedIcon>
  );
}

/** Lightbulb 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LightbulbIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb-3">
      <g data-part="gust">
        <path d="M0 12.5h3.5M-1 16h3" />
      </g>
      <g data-part="lamp">
        <path d="M12 1.5v5" />
        <g data-part="rays">
          <path d="M18.58 17.89L20.65 18.65" />
          <path d="M16.02 21.23L17.28 23.04" />
          <path d="M12 22.5L12 24.7" />
          <path d="M7.98 21.23L6.72 23.04" />
          <path d="M5.42 17.89L3.35 18.65" />
        </g>
        <g data-part="glass">
          <path data-fill="solid" d="M10 9.5c0 1.3-.6 2.2-1.5 3.2a4.5 4.5 0 1 0 7 0c-.9-1-1.5-1.9-1.5-3.2z" />
        </g>
        <rect data-fill="solid" x="9.5" y="6.5" width="5" height="3" rx="1" />
        <path data-fill="cutout" d="M10.5 9.5h3" />
      </g>
    </AnimatedIcon>
  );
}
