import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ruler, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RulerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler">
      <g data-part="whoosh">
        <path d="M2.04 17.75A11.5 11.5 0 0 1 0.89 9.02" />
        <path d="M21.96 6.25A11.5 11.5 0 0 1 23.11 14.98" />
      </g>
      <g data-part="spark">
        <path d="M4.5 3.8v2.4M3.3 5h2.4" />
        <path d="M19.5 17.8v2.4M18.3 19h2.4" />
      </g>
      <g data-part="ruler">
        <path data-fill="solid" d="M2.81 16.6L16.6 2.81L21.19 7.4L7.4 21.19z" />
        <g data-part="tk1">
          <path data-fill="cutout" d="M5.88 13.52L8 15.64" />
        </g>
        <g data-part="tk2">
          <path data-fill="cutout" d="M8.43 10.97L9.84 12.39" />
        </g>
        <g data-part="tk3">
          <path data-fill="cutout" d="M10.97 8.43L13.1 10.55" />
        </g>
        <g data-part="tk4">
          <path data-fill="cutout" d="M13.52 5.88L14.93 7.3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Ruler 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RulerIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler-2">
      <g data-part="rule">
        <path d="M4 6.5h16" />
      </g>
      <g data-part="cap-l">
        <path d="M4 4v5" />
      </g>
      <g data-part="cap-r">
        <path d="M20 4v5" />
      </g>
      <g data-part="spark">
        <path d="M22.9 5.43L24.19 3.9" />
        <path d="M23.4 6.5L25.4 6.5" />
        <path d="M22.9 7.57L24.19 9.1" />
      </g>
      <g data-part="ruler">
        <rect data-fill="solid" x="2.5" y="12.5" width="19" height="7.5" rx="1.5" />
        <g data-part="tk1">
          <path data-fill="cutout" d="M6 12.5v3.5" />
        </g>
        <g data-part="tk2">
          <path data-fill="cutout" d="M10 12.5v2.5" />
        </g>
        <g data-part="tk3">
          <path data-fill="cutout" d="M14 12.5v3.5" />
        </g>
        <g data-part="tk4">
          <path data-fill="cutout" d="M18 12.5v2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Ruler 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RulerIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler-3">
      <g data-part="dust">
        <path d="M1.5 22H-1M22.5 22H25" />
      </g>
      <g data-part="jump">
        <g data-part="tri">
          <path data-fill="solid" d="M3.5 3.5v17h17z" />
          <g data-part="hole">
            <path data-fill="hole" d="M7 10.5v6.5h6.5z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
