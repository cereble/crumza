import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brush, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush">
      <g data-part="fleck-l">
        <path d="M2.5 16.5h.01" />
        <path d="M1.5 20.5h.01" />
      </g>
      <g data-part="fleck-r">
        <path d="M21.5 16.5h.01" />
        <path d="M22.5 20.5h.01" />
      </g>
      <g data-part="brush">
        <path data-fill="solid" d="M10.5 8V4a1.5 1.5 0 0 1 3 0v4" />
        <rect data-fill="solid" x="6.5" y="8" width="11" height="4" rx="1" />
        <g data-part="hair">
          <path data-fill="solid" d="M7.5 12v8a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-8" />
          <path data-fill="cutout" d="M10.5 21v-3.5M13.5 21v-5" />
        </g>
        <path data-fill="cutout" d="M7.5 12h9" />
      </g>
    </AnimatedIcon>
  );
}

/** Brush 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrushIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush-2">
      <g data-part="coat">
        <path d="M2.5 9V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v4" />
      </g>
      <g data-part="drip">
        <path d="M6 11.5h.01" />
      </g>
      <g data-part="tool">
        <g data-part="roll">
          <rect data-fill="solid" x="2.5" y="3" width="15" height="6" rx="2" />
        </g>
        <path d="M17.5 6H19a1.5 1.5 0 0 1 1.5 1.5V11a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 0-1.5 1.5v2" />
        <g data-part="grip">
          <rect data-fill="solid" x="9.5" y="16" width="4" height="6" rx="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Brush 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrushIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush-3">
      <g data-part="drop">
        <path d="M3.5 11.5h.01" />
      </g>
      <g data-part="splat">
        <path d="M2.29 20.8L0.9 20" />
        <path d="M3.5 20.1L3.5 18.5" />
        <path d="M4.71 20.8L6.1 20" />
      </g>
      <g data-part="tin">
        <path data-fill="solid" d="M5.5 11h13v8.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z" />
        <path d="M4.5 11h15" />
        <path data-fill="cutout" data-part="run-1" pathLength="1" d="M8.5 11v4" />
        <path data-fill="cutout" data-part="run-2" pathLength="1" d="M12 11v6.5" />
        <path data-fill="cutout" data-part="run-3" pathLength="1" d="M15.5 11v3" />
      </g>
      <g data-part="brush">
        <rect data-fill="solid" x="3" y="3.5" width="9" height="4.5" rx="1" />
        <path data-fill="solid" d="M12 4.25h7a1.5 1.5 0 0 1 0 3h-7" />
        <path data-fill="cutout" d="M9.5 3.5V8" />
      </g>
    </AnimatedIcon>
  );
}
