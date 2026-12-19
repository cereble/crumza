import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git commit. */
export function GitCommitIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-commit">
      <g data-part="node">
        <path data-part="past" data-fill="ink" d="M5.85 12H2.3" />
        <path data-part="future" data-fill="ink" d="M18.15 12H21.7" />
        <path
          data-fill="solid"
          d="M5.85 12C5.85 8 8 5.85 12 5.85S18.15 8 18.15 12S16 18.15 12 18.15S5.85 16 5.85 12Z"
        />
        <g data-part="check" opacity="0">
          <path data-fill="cutout" d="M11.34 13.24L13.89 10.69" />
          <path data-part="latch" data-fill="cutout" d="M11.34 13.24L9.91 11.81" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
