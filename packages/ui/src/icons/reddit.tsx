import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Reddit, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RedditIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="reddit">
      <g data-part="snoo">
        <g data-part="antenna">
          <path d="M12 8l1.3-4.8 4 1" />
          <circle data-fill="solid" cx="19.2" cy="4.6" r="1.5" />
        </g>
        <path data-fill="solid" d="M3.5 14a8.5 6 0 0 1 17 0 8.5 6 0 0 1-17 0z" />
        <g data-part="eyes">
          <circle data-fill="hole" cx="8.6" cy="13" r="1.1" />
          <circle data-fill="hole" cx="15.4" cy="13" r="1.1" />
        </g>
        <path data-fill="cutout" d="M9 16.6a5.2 5.2 0 0 0 6 0" />
      </g>
    </AnimatedIcon>
  );
}
