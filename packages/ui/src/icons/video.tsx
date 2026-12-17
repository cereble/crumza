import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Video, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VideoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video">
      <g data-part="flash">
        <path d="M2.25 8.10L0.69 7.20" />
        <path d="M6.33 4.67L5.72 2.98" />
        <path d="M11.67 4.67L12.28 2.98" />
        <path d="M15.75 8.10L17.31 7.20" />
      </g>
      <g data-part="cam">
        <rect data-fill="solid" x="2.5" y="6.5" width="13" height="11" rx="2.5" />
        <g data-part="lens">
          <path data-fill="solid" d="M15.5 10.5l6-3.5v10l-6-3.5" />
        </g>
      </g>
      <g data-part="rec">
        <circle data-fill="hole" cx="6" cy="9.5" r="0.9" />
      </g>
    </AnimatedIcon>
  );
}

/** Video 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VideoIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video-2">
      <g data-part="snap">
        <path d="M21.01 7.09L21.87 4.74" />
        <path d="M21.91 7.99L24.26 7.13" />
        <path d="M21.8 9.25L23.96 10.5" />
      </g>
      <g data-part="board">
        <rect data-fill="solid" x="3" y="10.5" width="18" height="10" rx="2.5" />
        <g data-part="tri">
          <path data-fill="hole" d="M10.3 13.2v4.6l4.2-2.3z" />
        </g>
        <g data-part="arm">
          <path data-fill="solid" d="M3.4 6.4 19.6 3l.7 3L4.1 9.4z" />
          <path data-fill="cutout" d="M8.5 5.4l1.5 2.7M13.5 4.4l1.5 2.7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Video 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VideoIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video-3">
      <path data-part="tail" pathLength="1" d="M12 21h9.5" />
      <g data-part="wind">
        <path d="M2.5 8.5h-3M1.5 12h-4M2.5 15.5h-3" />
      </g>
      <g data-part="shock">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="roll">
        <g data-part="reel">
          <circle data-fill="solid" cx="12" cy="12" r="9" />
          <circle data-fill="hole" cx="12" cy="7.3" r="1.7" />
          <circle data-fill="hole" cx="16.7" cy="12" r="1.7" />
          <circle data-fill="hole" cx="12" cy="16.7" r="1.7" />
          <circle data-fill="hole" cx="7.3" cy="12" r="1.7" />
          <path data-fill="cutout" d="M12 12h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
