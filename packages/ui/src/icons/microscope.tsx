import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Microscope. */
export function MicroscopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope">
      <path
        data-fill="ink"
        d="M3.58 21.19H20.2M14.1 21.19C17.4 20.42 19.9 18.58 19.9 15.75C19.9 12.68 17.92 10.82 15.52 10.13M8.3 17.52V20.76"
      />
      <path data-part="slide" data-fill="ink" d="M4.45 17.09H12.23" />
      <g data-part="tube">
        <path data-fill="ink" d="M11.85 3.4L13.21 4.13M12.53 3.76L11.76 5.2M8.94 10.5L8.12 12.02" />
        <path
          data-fill="surface"
          d="M11.96 4.83C13.8 5.82 13.98 6.38 13 8.21L12.13 9.85C11.15 11.68 10.58 11.85 8.74 10.87C6.9 9.88 6.72 9.32 7.7 7.49L8.57 5.85C9.55 4.02 10.12 3.85 11.96 4.83Z"
        />
      </g>
      <circle data-fill="always" cx="15.52" cy="10.13" r="2.29" />
      <path
        data-part="dial"
        data-fill="paper"
        stroke="none"
        d="M14.32 10.57L15.22 8.89A.85 .85 0 0 1 16.72 9.69L15.82 11.37A.85 .85 0 0 1 14.32 10.57Z"
      />
    </AnimatedIcon>
  );
}

/** Petri dish. */
export function MicroscopeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope-2">
      <circle data-fill="solid" cx="12" cy="12" r="9.48" />
      <path
        data-part="membrane"
        data-fill="hole"
        d="M7.82 8.25L9.36 7.09C11.74 5.3 14.4 8.84 12.02 10.63L10.48 11.79C8.1 13.58 5.44 10.04 7.82 8.25Z"
      />
      <path
        data-part="crescent"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12.4898 15.7685A3.3 3.3 0 0 0 14.77 12.63A1.32 1.32 0 0 1 17.41 12.63A5.94 5.94 0 0 1 13.3056 18.2793A1.32 1.32 0 0 1 12.4898 15.7685Z"
      />
      <circle data-part="bud" data-fill="hole" fill="currentColor" stroke="none" cx="16.09" cy="12.63" r="1.29" />
      <circle data-part="grain" data-fill="hole" fill="currentColor" stroke="none" cx="7.36" cy="15.84" r="1.3" />
    </AnimatedIcon>
  );
}

/** Swivel microscope. */
export function MicroscopeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope-3">
      <path data-fill="ink" d="M4.06 21.2H20.36M17.06 21.2V14.32C17.06 8.56 16.13 7.78 9.77 8.29" />
      <path data-part="stage" data-fill="ink" d="M3.45 17.4H18.51" />
      <g data-part="barrel">
        <path d="M10.695 2.55L13.417 3.762M12.056 3.156L10.901 5.75" />
        <path
          fill="currentColor"
          stroke="none"
          d="M7.184 10.532L6.503 12.703Q6.258 13.425 6.961 13.739L7.601 14.023Q8.304 14.336 8.677 13.671L9.834 11.712Z"
        />
        <path
          data-fill="surface"
          d="M7.391 6.158C7.969 4.861 9.058 4.678 10.994 5.54C12.931 6.403 13.523 7.334 12.946 8.631L12.149 10.422C11.311 12.304 10.393 12.103 8.456 11.241C6.52 10.378 5.756 9.831 6.594 7.949Z"
        />
      </g>
      <circle data-fill="hole" fill="currentColor" stroke="none" cx="9.77" cy="8.29" r="1.15" />
    </AnimatedIcon>
  );
}
