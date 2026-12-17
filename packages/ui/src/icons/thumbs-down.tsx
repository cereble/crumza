import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbs down, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down">
      <g data-part="thud">
        <path d="M7 22.8H4.5M16 22.8h2.5" />
      </g>
      <g data-part="buzz">
        <path d="M0.8 7v5M23.2 7v5" />
      </g>
      <g data-part="hand">
        <path
          data-fill="solid"
          d="M17 13.5l-4 7.5a2 2 0 0 1-2.9-2.2L11 14.5H5.6a2 2 0 0 1-2-2.4l1.3-6.6a2.5 2.5 0 0 1 2.5-2H19.5A1.5 1.5 0 0 1 21 5v7a1.5 1.5 0 0 1-1.5 1.5H17"
        />
        <path data-fill="cutout" d="M17 13.5v-10" />
      </g>
    </AnimatedIcon>
  );
}

/** Thumbs down 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsDownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down-2">
      <g data-part="thud">
        <path d="M9.5 23h-2M15.5 23h2" />
      </g>
      <g data-part="hand">
        <rect data-fill="solid" x="2.5" y="3" width="4" height="10.5" rx="1.5" />
        <path
          data-fill="solid"
          d="M8.5 13.5l3.3 7.5a2 2 0 0 0 2.9-2.2L13.9 14.5h4.6a2 2 0 0 0 2-2.4l-1.3-6.6a2.5 2.5 0 0 0-2.5-2H8.5z"
        />
      </g>
      <g data-part="sparks">
        <path d="M20.5 17.3v2.4M19.3 18.5h2.4" />
        <path d="M5 18.1v1.8M4.1 19h1.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Thumbs down 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down-3">
      <g data-part="shock">
        <rect x="3" y="3" width="18" height="18" rx="5" />
      </g>
      <g data-part="chips">
        <path d="M21.33 2.67L22.75 1.25" />
        <path d="M21.33 21.33L22.75 22.75" />
        <path d="M2.67 21.33L1.25 22.75" />
        <path d="M2.67 2.67L1.25 1.25" />
      </g>
      <g data-part="tile">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
        <g data-part="thumb">
          <path
            data-fill="cutout"
            d="M15 11.9l-2.2 4.2a1.2 1.2 0 0 1-2.2-.8l.5-2.3H8.5a1.4 1.4 0 0 1-1.4-1.7l.7-3.2a1.7 1.7 0 0 1 1.7-1.4H15z"
          />
          <path data-fill="cutout" d="M17 6.7v5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
