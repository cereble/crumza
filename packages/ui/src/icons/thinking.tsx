import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thinking. */
export function ThinkingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thinking">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M6.58 19.24V17.78C6.58 16.05 3.22 15.19 3.22 10.23C3.22 5.87 6.31 2.79 10.82 2.79C15.98 2.79 17.64 6.07 18.46 9.06C18.78 10.24 20.56 11.67 20.56 12.46C20.56 13.17 20.03 13.35 19.24 13.48Q18.69 13.57 18.62 14.11L18.53 14.79C18.27 16.8 17.49 17.33 15.82 17.33H15.18Q14.18 17.33 14.18 18.33V19.24C14.18 20.7 13.75 21.13 12.29 21.13H8.47C7.01 21.13 6.58 20.7 6.58 19.24Z"
        />
        <circle data-part="left" data-fill="hole" stroke="none" fill="currentColor" cx="7.2" cy="9.8" r="1.17" />
        <circle data-part="centre" data-fill="hole" stroke="none" fill="currentColor" cx="10.85" cy="9.8" r="1.17" />
        <circle data-part="right" data-fill="hole" stroke="none" fill="currentColor" cx="14.5" cy="9.8" r="1.17" />
        <path
          data-part="idea"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M10.4 5.91C10.61 5.39 11.09 5.39 11.3 5.91C12.22 8.15 12.5 8.43 14.74 9.35C15.26 9.56 15.26 10.04 14.74 10.25C12.5 11.17 12.22 11.45 11.3 13.69C11.09 14.21 10.61 14.21 10.4 13.69C9.48 11.45 9.2 11.17 6.96 10.25C6.44 10.04 6.44 9.56 6.96 9.35C9.2 8.43 9.48 8.15 10.4 5.91Z"
        />
      </g>
      <path
        data-part="glint"
        opacity="0"
        stroke="none"
        fill="currentColor"
        d="M19.94 2.02C20.05 1.75 20.29 1.75 20.4 2.02C20.87 3.16 21.01 3.3 22.15 3.77C22.42 3.88 22.42 4.12 22.15 4.23C21.01 4.7 20.87 4.84 20.4 5.98C20.29 6.25 20.05 6.25 19.94 5.98C19.47 4.84 19.33 4.7 18.19 4.23C17.92 4.12 17.92 3.88 18.19 3.77C19.33 3.3 19.47 3.16 19.94 2.02Z"
      />
    </AnimatedIcon>
  );
}
