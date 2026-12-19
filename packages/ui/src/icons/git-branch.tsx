import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git branch. */
export function GitBranchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-branch">
      <g data-part="stem">
        <path data-fill="ink" d="M6.1 16.01V7.99" />
        <path
          data-fill="solid"
          d="M3.46 5.35C3.46 3.634 4.384 2.71 6.1 2.71S8.74 3.634 8.74 5.35S7.816 7.99 6.1 7.99S3.46 7.066 3.46 5.35Z"
        />
        <path
          data-fill="solid"
          d="M3.46 18.65C3.46 16.934 4.384 16.01 6.1 16.01S8.74 16.934 8.74 18.65S7.816 21.29 6.1 21.29S3.46 20.366 3.46 18.65Z"
        />
      </g>
      <path data-part="fork" data-fill="ink" d="M6.1 14.78Q6.1 12.8 8.1 12.3L11.86 11.36" />
      <g data-part="branch">
        <path data-fill="ink" d="M11.2 11.525L15 10.575C16.9 10.1 17.9 9.81 17.9 8.12V7.99" />
        <path
          data-fill="solid"
          d="M15.26 5.35C15.26 3.634 16.184 2.71 17.9 2.71S20.54 3.634 20.54 5.35S19.616 7.99 17.9 7.99S15.26 7.066 15.26 5.35Z"
        />
      </g>
      <path
        data-part="source"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M4.04 18.65C4.04 17.311 4.761 16.59 6.1 16.59S8.16 17.311 8.16 18.65S7.439 20.71 6.1 20.71S4.04 19.989 4.04 18.65Z"
      />
      <path
        data-part="commit"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M15.84 5.35C15.84 4.011 16.561 3.29 17.9 3.29S19.96 4.011 19.96 5.35S19.239 7.41 17.9 7.41S15.84 6.689 15.84 5.35Z"
      />
    </AnimatedIcon>
  );
}
