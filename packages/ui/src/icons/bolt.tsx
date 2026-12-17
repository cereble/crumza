import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bolt, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BoltIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt">
      <g data-part="ground">
        <path d="M6 21.5h12" />
      </g>
      <g data-part="sparks">
        <path d="M9.65 19.64L7.30 18.79" />
        <path d="M10.75 18.33L9.50 16.17" />
        <path d="M13.25 18.33L14.50 16.17" />
        <path d="M14.35 19.64L16.70 18.79" />
      </g>
      <g data-part="bolt">
        <path data-fill="solid" d="M13 2.5 4.5 13.5h7l-1 8 8.5-11h-7z" />
      </g>
    </AnimatedIcon>
  );
}

/** Bolt 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BoltIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="sparks">
        <path d="M16.13 2.02L16.97 -0.01" />
        <path d="M21.98 7.87L24.01 7.03" />
        <path d="M21.98 16.13L24.01 16.97" />
        <path d="M16.13 21.98L16.97 24.01" />
        <path d="M7.87 21.98L7.03 24.01" />
        <path d="M2.02 16.13L-0.01 16.97" />
        <path d="M2.02 7.87L-0.01 7.03" />
        <path d="M7.87 2.02L7.03 -0.01" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="strike">
        <g data-part="zap">
          <path data-fill="hole" d="M12.8 6 8.4 12.7h3.4l-.9 5.3 4.7-6.9h-3.6z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bolt 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BoltIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt-3">
      <g data-part="flash">
        <path d="M6.61 20.88L3.98 19.93" />
        <path d="M7.59 19.85L6.48 17.28" />
        <path d="M9.01 19.85L10.12 17.28" />
        <path d="M9.99 20.88L12.62 19.93" />
      </g>
      <g data-part="big">
        <path data-fill="solid" d="M10.5 2.5 4 12.8h5.2l-.9 8.7 6.9-11h-5.2z" />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="mini">
            <path data-fill="solid" d="M19.3 3l-2.8 4.8h2.5l-.5 4.5 3.3-5.6h-2.6z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
