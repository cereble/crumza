import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mic, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic">
      <g data-part="wave-l">
        <path d="M3.5 7a7.5 7.5 0 0 0 0 8" />
      </g>
      <g data-part="wave-r">
        <path d="M20.5 7a7.5 7.5 0 0 1 0 8" />
      </g>
      <g data-part="mic">
        <rect data-fill="solid" x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
        <path d="M12 17.5V21" />
        <path d="M8.5 21h7" />
      </g>
    </AnimatedIcon>
  );
}

/** Mic 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic-2">
      <g data-part="thud">
        <path d="M4 21.8h-2.5M9 22.6h7M20 21.8h2.5" />
      </g>
      <g data-part="boom">
        <path d="M14.22 1.21L13.8 -1.15" />
        <path d="M18.92 1.94L20.03 -0.19" />
        <path d="M22.21 5.37L24.38 4.36" />
        <path d="M22.72 10.1L25.07 10.62" />
        <path d="M20.26 14.17L21.8 16.01" />
      </g>
      <g data-part="toss">
        <g data-part="mic">
          <path data-fill="solid" d="M10.9 10.4 3.6 18.3a1.5 1.5 0 0 0 2.1 2.1l7.9-7.3" />
          <circle data-fill="solid" cx="15.5" cy="8.5" r="5.2" />
          <path data-fill="cutout" d="M10.5 7.1l6.4 6.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Mic 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic-3">
      <g data-part="wave-l">
        <path d="M3.8 5.5a6.5 6.5 0 0 0 0 6.5" />
      </g>
      <g data-part="wave-r">
        <path d="M20.2 5.5a6.5 6.5 0 0 1 0 6.5" />
      </g>
      <g data-part="bob">
        <g data-part="neck">
          <path d="M12 14.5v3.5" />
        </g>
        <g data-part="press">
          <g data-part="head">
            <rect data-fill="solid" x="7" y="3" width="10" height="11.5" rx="5" />
            <path data-fill="cutout" d="M7.3 6.5h9.4M7 9h10M7.5 11.5h9" />
          </g>
        </g>
      </g>
      <g data-part="foot">
        <path d="M7.5 20.5h9M12 18v2.5" />
      </g>
    </AnimatedIcon>
  );
}
