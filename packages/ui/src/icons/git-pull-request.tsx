import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git pull request. */
export function GitPullRequestIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-pull-request">
      <g data-part="base">
        <path data-fill="ink" d="M5.55 15.91V9.05" />
        <path
          data-fill="solid"
          d="M2.91 6.41C2.91 4.694 3.834 3.77 5.55 3.77S8.19 4.694 8.19 6.41 7.266 9.05 5.55 9.05 2.91 8.126 2.91 6.41Z"
        />
        <path
          data-fill="solid"
          d="M2.91 18.55C2.91 16.834 3.834 15.91 5.55 15.91S8.19 16.834 8.19 18.55 7.266 21.19 5.55 21.19 2.91 20.266 2.91 18.55Z"
        />
      </g>
      <g data-part="proposed">
        <path data-fill="ink" d="M18.7 15.91V12.38" />
        <path
          data-fill="solid"
          d="M16.06 18.55C16.06 16.834 16.984 15.91 18.7 15.91S21.34 16.834 21.34 18.55 20.416 21.19 18.7 21.19 16.06 20.266 16.06 18.55Z"
        />
      </g>
      <g data-part="turn">
        <path data-fill="ink" d="M18.7 13.32V9.7C18.7 7.22 17.75 6.41 15.08 6.41H12.22" />
        <path
          data-fill="ink"
          d="M14.4 3.1C13.73 3.65 12.93 5.05 12.39 5.73Q11.85 6.41 12.39 7.09C12.93 7.77 13.73 9.17 14.4 9.72"
        />
      </g>
      <path
        data-part="offer"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M16.64 18.55C16.64 17.211 17.361 16.49 18.7 16.49S20.76 17.211 20.76 18.55 20.039 20.61 18.7 20.61 16.64 19.889 16.64 18.55Z"
      />
      <path
        data-part="accept"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M3.49 6.41C3.49 5.071 4.211 4.35 5.55 4.35S7.61 5.071 7.61 6.41 6.889 8.47 5.55 8.47 3.49 7.749 3.49 6.41Z"
      />
    </AnimatedIcon>
  );
}
