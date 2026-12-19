import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git merge. */
export function GitMergeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-merge">
      <g data-part="merge">
        <path data-fill="ink" d="M7.3 8.65V9.65" />
        <path
          data-fill="solid"
          d="M4.15 5.5C4.15 3.453 5.252 2.35 7.3 2.35S10.45 3.453 10.45 5.5S9.348 8.65 7.3 8.65S4.15 7.547 4.15 5.5Z"
        />
        <g data-part="main">
          <path data-fill="ink" d="M7.3 9.65V15.75" />
          <path
            data-fill="solid"
            d="M4.5 18.55C4.5 16.73 5.48 15.75 7.3 15.75S10.1 16.73 10.1 18.55S9.12 21.35 7.3 21.35S4.5 20.37 4.5 18.55Z"
          />
          <path
            data-part="incoming"
            data-fill="hole"
            fill="currentColor"
            stroke="none"
            opacity="0"
            d="M4.96 18.55C4.96 17.029 5.779 16.21 7.3 16.21S9.64 17.029 9.64 18.55S8.821 20.89 7.3 20.89S4.96 20.071 4.96 18.55Z"
          />
        </g>
        <g data-part="branch">
          <path data-fill="ink" d="M7.3 9.65C9.16 11.71 10.84 12.85 13.99 12.85" />
          <path
            data-fill="solid"
            d="M13.99 12.85C13.99 11.03 14.97 10.05 16.79 10.05S19.59 11.03 19.59 12.85S18.61 15.65 16.79 15.65S13.99 14.67 13.99 12.85Z"
          />
          <path
            data-part="incoming"
            data-fill="hole"
            fill="currentColor"
            stroke="none"
            opacity="0"
            d="M14.45 12.85C14.45 11.329 15.269 10.51 16.79 10.51S19.13 11.329 19.13 12.85S18.311 15.19 16.79 15.19S14.45 14.371 14.45 12.85Z"
          />
        </g>
        <path
          data-part="saved"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          opacity="0"
          d="M4.62 5.5C4.62 3.758 5.558 2.82 7.3 2.82S9.98 3.758 9.98 5.5S9.042 8.18 7.3 8.18S4.62 7.242 4.62 5.5Z"
        />
      </g>
    </AnimatedIcon>
  );
}
