import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Navigation. */
export function NavigationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation">
      <path data-part="near" data-fill="ink" opacity="0" d="M8.39 15.61 6.69 17.31" />
      <path data-part="far" data-fill="ink" opacity="0" d="M3.81 20.19 2.57 21.43" />
      <path
        data-part="pointer"
        data-fill="solid"
        d="M9.97 4.9C10.63 3.34 11.04 2.84 12 2.84S13.37 3.34 14.03 4.9L19 16.7C19.90 18.84 18.72 20.13 16.77 19.07L13.9 17.51C12.52 16.76 11.48 16.76 10.1 17.51L7.23 19.07C5.28 20.13 4.1 18.84 5 16.7Z"
      />
    </AnimatedIcon>
  );
}

/** Needle. */
export function NavigationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation-2">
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

/** Route. */
export function NavigationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation-3">
      <g data-part="start">
        <path data-part="bend" d="M4.65 16.71C4.65 12.92 5.25 11.44 7.17 11.25" />
        <circle data-fill="solid" cx="4.65" cy="19.07" r="2.37" />
      </g>
      <path data-part="trail" d="M10.16 11.42Q11.25 11.49 12.15 11.09" />
      <path
        data-part="pointer"
        data-fill="solid"
        d="M19.85 2.76A1.11 1.11 0 0 1 21.29 4.2L18.13 12.13A1.11 1.11 0 0 1 16.07 12.15L15.26 10.18Q14.85 9.2 13.87 8.79L11.9 7.98A1.11 1.11 0 0 1 11.92 5.92Z"
      />
    </AnimatedIcon>
  );
}
