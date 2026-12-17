import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** YouTube, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function YoutubeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="youtube">
      <g data-part="burst">
        <path d="M10.61 4.7L9.14 3.85" />
        <path d="M11.2 4.11L10.35 2.64" />
        <path d="M12 3.9L12 2.2" />
        <path d="M12.8 4.11L13.65 2.64" />
        <path d="M13.39 4.7L14.86 3.85" />
      </g>
      <g data-part="button">
        <rect data-fill="solid" x="2" y="5.5" width="20" height="13" rx="4" />
        <g data-part="arrow">
          <path data-fill="hole" d="M10 9.2v5.6l5-2.8z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
