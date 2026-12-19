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

/** Shield warning. */
export function ShieldAlertIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert-2">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M9.8 2.29c1.26 0 3.17 1.63 5.75 2.09 1.71.31 2.13 1.14 2.13 3.68v1.8c0 5.73-5.09 11.02-7.88 11.02S1.92 15.59 1.92 9.86v-1.8c0-2.54.42-3.37 2.13-3.68C6.63 3.92 8.54 2.29 9.8 2.29Z"
        />
      </g>
      <g data-part="badge">
        <circle
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          cx="16.67"
          cy="16.58"
          r="7.26"
        />
        <circle data-fill="solid" cx="16.67" cy="16.58" r="5.23" />
        <g data-part="stem">
          <path data-fill="cutout" d="M16.67 14.06v2.15" />
        </g>
        <g data-part="dot">
          <path data-fill="cutout" d="M16.66 19.08h.02" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Broken shield. */
export function ShieldAlertIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-alert-3">
      <g data-part="guard">
        <g data-part="main">
          <path
            data-fill="solid"
            stroke="none"
            d="M18.78 12.67c0 4.25-5.48 8.9-8 8.9s-8-4.65-8-8.9V9.76c0-2.33.32-3.1 2.18-3.56 2.84-.66 4.32-1.53 5.82-1.53l.52-.52c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86Z"
          />
          <path d="M18.78 12.67c0 4.25-5.48 8.9-8 8.9s-8-4.65-8-8.9V9.76c0-2.33.32-3.1 2.18-3.56 2.84-.66 4.32-1.53 5.82-1.53" />
          <g data-part="edge">
            <path d="M10.78 4.67c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86" />
          </g>
          <g data-part="stem">
            <path data-fill="cutout" d="M9.92 9.91v3.98" />
          </g>
          <g data-part="dot">
            <path data-fill="cutout" d="M9.9 16.98h.04" />
          </g>
        </g>
        <g data-part="shard">
          <path
            data-fill="solid"
            stroke="none"
            d="M21.22 10.33V7.42c0-2.33-.32-3.1-2.18-3.56-2.84-.66-4.32-1.53-5.82-1.53l-.52.52c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86Z"
          />
          <path d="M21.22 10.33V7.42c0-2.33-.32-3.1-2.18-3.56-2.84-.66-4.32-1.53-5.82-1.53" />
          <g data-part="edge">
            <path d="M13.22 2.33c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
