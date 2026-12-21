import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Swivel microscope. */
export function SwivelMicroscopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="swivel-microscope">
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
