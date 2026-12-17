import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Image, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ImageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image">
      <g data-part="frame">
        <rect data-fill="solid" x="3" y="4" width="18" height="16" rx="3" />
        <g data-part="sun">
          <circle data-fill="hole" cx="8.5" cy="9.5" r="1.6" />
        </g>
        <g data-part="hills">
          <path data-fill="cutout" d="M3.5 17.5l5-5 4 4 3-3 5 5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Image 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ImageIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image-2">
      <g data-part="deck">
        <g data-part="back">
          <path d="M7 4h11.5A2.5 2.5 0 0 1 21 6.5V16" />
        </g>
        <g data-part="front">
          <rect data-fill="solid" x="3" y="7.5" width="15" height="13" rx="2.5" />
          <g data-part="sun">
            <circle data-fill="hole" cx="7.3" cy="11.5" r="1.3" />
          </g>
          <path data-fill="cutout" d="M3.6 17.6l3.9-3.9 3.3 3.3 2.4-2.4 4.2 4.2" />
        </g>
      </g>
      <g data-part="spark">
        <path d="M20.5 18.7v2.6M19.2 20h2.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Image 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ImageIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image-3">
      <g data-part="hang">
        <g data-part="shrink">
          <path d="M7 8 12 3.2 17 8" />
          <rect data-fill="solid" x="3.5" y="8" width="17" height="12.5" rx="2.5" />
          <g data-part="sun">
            <circle data-fill="hole" cx="8.3" cy="12" r="1.3" />
          </g>
          <path data-fill="cutout" d="M4.1 17.6l4.4-3.6 3.5 3 2.6-2.2 5.3 4.4" />
        </g>
      </g>
      <g data-part="nail">
        <path d="M10.59 1.79L8.89 0.09" />
        <path d="M12 1.2L12 -1.2" />
        <path d="M13.41 1.79L15.11 0.09" />
      </g>
    </AnimatedIcon>
  );
}
