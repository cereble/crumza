import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crop, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop">
      <g data-part="keep">
        <rect data-fill="solid" x="9" y="9" width="6" height="6" rx="1.2" />
      </g>
      <g data-part="frame">
        <g data-part="l1">
          <path d="M6 2v14a2 2 0 0 0 2 2h14" />
        </g>
        <g data-part="l2">
          <path d="M18 22V8a2 2 0 0 0-2-2H2" />
        </g>
      </g>
      <g data-part="spark-a">
        <path d="M21 1.8v2.4M19.8 3h2.4" />
      </g>
      <g data-part="spark-b">
        <path d="M3 19.8v2.4M1.8 21h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Crop 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CropIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop-2">
      <g data-part="photo">
        <rect data-fill="solid" x="7" y="7" width="10" height="10" rx="2" />
        <g data-part="sun">
          <circle data-fill="hole" cx="10.2" cy="10.2" r="0.7" />
        </g>
        <path data-fill="cutout" d="M7.5 15.2l2.8-2.8 2.2 2.2 1.5-1.5 2.5 2.5" />
      </g>
      <g data-part="c1">
        <path d="M3 8V5a2 2 0 0 1 2-2h3" />
      </g>
      <g data-part="c2">
        <path d="M16 3h3a2 2 0 0 1 2 2v3" />
      </g>
      <g data-part="c3">
        <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
      </g>
      <g data-part="c4">
        <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
      </g>
      <g data-part="spark">
        <path d="M22.5 0.4v2.2M21.4 1.5h2.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Crop 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CropIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop-3">
      <g data-part="frame">
        <path d="M6 4v11a2 2 0 0 0 2 2h11" />
        <path d="M17 20V9a2 2 0 0 0-2-2H4" />
      </g>
      <g data-part="arrow">
        <path d="M14.5 2.5a7 7 0 0 1 6.9 6" />
        <path d="M19.4 7.3l2 1.9 1.6-2.2" />
      </g>
      <g data-part="ticks">
        <path d="M3 19.8v2.4M1.8 21h2.4" />
      </g>
    </AnimatedIcon>
  );
}
