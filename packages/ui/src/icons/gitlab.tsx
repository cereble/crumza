import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** GitLab, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GitlabIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gitlab">
      <g data-part="prick">
        <path d="M3.2 1.5 4 3M20.8 1.5 20 3M1 5.5l1.6.6M23 5.5l-1.6.6" />
      </g>
      <g data-part="fox">
        <path data-fill="solid" d="M12 20.5 2.8 13.6l2.9-9.6 2.6 6.5h7.4l2.6-6.5 2.9 9.6z" />
      </g>
    </AnimatedIcon>
  );
}
