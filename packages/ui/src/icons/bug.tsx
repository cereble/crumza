import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bug, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BugIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bug">
      <g data-part="bug">
        <g data-part="feelers">
          <path d="M10.2 5.9 8.5 3.5M13.8 5.9l1.7-2.4" />
        </g>
        <g data-part="legs-l">
          <path d="M7.3 11.5 5 10.5 4 8M7 14.5H3.5M7.4 17.5 5 18.7l-1 2.3" />
        </g>
        <g data-part="legs-r">
          <path d="M16.7 11.5 19 10.5l1-2.5M17 14.5h3.5M16.6 17.5 19 18.7l1 2.3" />
        </g>
        <path data-fill="solid" d="M9.2 8.9V8a2.8 2.8 0 0 1 5.6 0v.9" />
        <path data-fill="solid" d="M7 13a5 5 0 0 1 10 0v2.5a5 5 0 0 1-10 0z" />
        <path data-fill="cutout" d="M12 8.5v11.5" />
      </g>
    </AnimatedIcon>
  );
}
