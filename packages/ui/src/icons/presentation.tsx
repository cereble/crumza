import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Presentation, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PresentationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation">
      <g data-part="legs">
        <path d="M12 15v3M8.5 21.5l3.5-3.5 3.5 3.5" />
      </g>
      <g data-part="screen">
        <path data-fill="solid" d="M4 3.5V13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3.5z" />
        <path data-fill="cutout" data-part="line" pathLength="1" d="M7.5 11.5l3-3 2.5 2 3.5-3.5" />
        <g data-part="spark">
          <path data-fill="cutout" d="M16.5 4.9v4.2M14.4 7h4.2" />
        </g>
      </g>
      <path d="M2 3.5h20" />
      <g data-part="whoosh">
        <path d="M1.5 8v5M22.5 8v5" />
      </g>
    </AnimatedIcon>
  );
}

/** Presentation 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PresentationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation-2">
      <g data-part="burst">
        <path d="M14.47 0.77L13.19 -0.76" />
        <path d="M15.5 0.4L15.5 -1.6" />
        <path d="M16.53 0.77L17.81 -0.76" />
      </g>
      <g data-part="easel">
        <path d="M8 14.5 5.5 21.5M16 14.5l2.5 7M12 14.5V19" />
        <rect data-fill="solid" x="4" y="2.5" width="16" height="12" rx="2" />
        <g data-part="b1">
          <path data-fill="cutout" d="M8.5 11.5v-2" />
        </g>
        <g data-part="b2">
          <path data-fill="cutout" d="M12 11.5v-4" />
        </g>
        <g data-part="b3">
          <path data-fill="cutout" d="M15.5 11.5v-6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Presentation 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PresentationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation-3">
      <g data-part="click">
        <path d="M15.9 13.63L14.87 14" />
        <path d="M15.7 12.5L14.6 12.5" />
        <path d="M15.9 11.37L14.87 11" />
      </g>
      <g data-part="cheer">
        <path d="M19 4.3v2.4M17.8 5.5h2.4" />
      </g>
      <path d="M8.25 12v8.5M5 20.5h6.5" />
      <g data-part="slide">
        <rect data-fill="solid" x="2" y="3" width="12.5" height="9" rx="2" />
        <path data-fill="cutout" data-part="trend" pathLength="1" d="M5 9.5 7.5 7l2 1.5L12 6" />
      </g>
      <g data-part="person">
        <g data-part="head">
          <circle data-fill="solid" cx="19" cy="12.5" r="2" />
        </g>
        <path data-fill="solid" d="M15.5 20.5a3.5 3.5 0 0 1 7 0z" />
      </g>
    </AnimatedIcon>
  );
}
