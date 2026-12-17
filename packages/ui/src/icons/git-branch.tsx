import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git branch, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GitBranchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-branch">
      <g data-part="ring">
        <circle cx="18" cy="7" r="2.5" />
      </g>
      <path data-part="trunk" pathLength="1" d="M6 15.5v-7" />
      <path data-part="branch" pathLength="1" d="M8.5 18c5.5 0 9.5-3.5 9.5-8.5" />
      <g data-part="base">
        <circle data-fill="solid" cx="6" cy="18" r="2.5" />
      </g>
      <g data-part="head">
        <circle data-fill="solid" cx="6" cy="6" r="2.5" />
      </g>
      <g data-part="tip">
        <circle data-fill="solid" cx="18" cy="7" r="2.5" />
      </g>
    </AnimatedIcon>
  );
}
