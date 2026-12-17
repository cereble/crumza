import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Play, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="wind">
        <path d="M1.5 9.5h3M0.5 12h3.5M1.5 14.5h3" />
      </g>
      <g data-part="tri">
        <path data-fill="hole" d="M10 8.4v7.2a.6.6 0 0 0 .9.52l6-3.6a.6.6 0 0 0 0-1.04l-6-3.6a.6.6 0 0 0-.9.52z" />
      </g>
    </AnimatedIcon>
  );
}

/** Play 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlayIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-2">
      <g data-part="ghost-1">
        <path d="M10 8.3v7.4a.6.6 0 0 0 .9.5l6-3.7a.6.6 0 0 0 0-1l-6-3.7a.6.6 0 0 0-.9.5z" />
      </g>
      <g data-part="ghost-2">
        <path d="M10 8.3v7.4a.6.6 0 0 0 .9.5l6-3.7a.6.6 0 0 0 0-1l-6-3.7a.6.6 0 0 0-.9.5z" />
      </g>
      <g data-part="box">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
        <g data-part="dash">
          <g data-part="tri">
            <path data-fill="hole" d="M10 8.3v7.4a.6.6 0 0 0 .9.5l6-3.7a.6.6 0 0 0 0-1l-6-3.7a.6.6 0 0 0-.9.5z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Play 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlayIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-3">
      <g data-part="beat">
        <path d="M18.2 18.45L16.21 17.3" />
        <path d="M19.5 17.7L19.5 15.4" />
        <path d="M20.8 18.45L22.79 17.3" />
      </g>
      <g data-part="thud">
        <path d="M13.8 19.8h-1.6M22.7 19.8h1.6" />
      </g>
      <g data-part="tri">
        <g data-part="tri-roll">
          <path data-fill="solid" d="M4 6.3v11.4a.7.7 0 0 0 1.1.6l8-5.7a.7.7 0 0 0 0-1.2l-8-5.7a.7.7 0 0 0-1.1.6z" />
        </g>
      </g>
      <g data-part="bar-1">
        <path d="M16.5 6v12" />
      </g>
      <g data-part="bar-2">
        <path d="M20 6v12" />
      </g>
    </AnimatedIcon>
  );
}
