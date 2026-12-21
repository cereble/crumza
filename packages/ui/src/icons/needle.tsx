import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Needle. */
export function NeedleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="needle">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M12 2.74C18.33 2.74 21.26 5.67 21.26 12S18.33 21.26 12 21.26 2.74 18.33 2.74 12 5.67 2.74 12 2.74Z"
        />
        <path
          data-part="needle"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M16.86 7.14C17.3 7.58 17.194 8.2 16.85 9.04L15.08 13.36C14.5 14.78 14 15.15 12.58 15.63L9.03 16.84C8.27 17.1 7.71 17.11 7.3 16.7S6.9 15.73 7.16 14.97L8.37 11.42C8.85 10 9.22 9.5 10.64 8.92L14.96 7.15C15.8 6.806 16.42 6.7 16.86 7.14ZM11.12 11.46Q10.33 10.67 9.94 11.79L9.07 14.23Q8.67 15.33 9.77 14.93L12.21 14.06Q13.33 13.67 12.54 12.88Z"
        />
      </g>
    </AnimatedIcon>
  );
}
