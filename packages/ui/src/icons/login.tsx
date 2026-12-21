import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Log in. */
export function LoginIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login">
      <g data-part="upper">
        <path data-fill="ink" d="M12.09 3.38H15.34C18.983 3.38 20.5 4.897 20.5 8.54V13.42" />
        <path
          data-fill="solid"
          stroke="none"
          d="M12.09 3.38H15.34C18.983 3.38 20.5 4.897 20.5 8.54V13.42L19.275 9.42C19.275 6.43 18.8 4.605 12.09 4.605Z"
        />
      </g>
      <g data-part="lower">
        <path data-fill="ink" d="M12.09 20.62H15.34C18.983 20.62 20.5 19.103 20.5 15.46V10.58" />
        <path
          data-fill="solid"
          stroke="none"
          d="M12.09 20.62H15.34C18.983 20.62 20.5 19.103 20.5 15.46V10.58L19.275 14.58C19.275 17.57 18.8 19.395 12.09 19.395Z"
        />
      </g>
      <g data-part="arrow">
        <path
          data-fill="ink"
          d="M9.46 7.73C11.08 9.096 11.933 9.809 13.07 10.9C13.883 11.68 13.883 12.32 13.07 13.1C11.933 14.191 11.08 14.904 9.46 16.27"
        />
        <path data-fill="ink" d="M13.38 12H7.86" />
        <path
          data-fill="always"
          stroke="none"
          d="M11.25 10.31C11.77 10.91 11.76 11.15 11.07 11.15L11.07 12.85C11.76 12.85 11.77 13.09 11.25 13.69L13.54 12Z"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M9.46 7.73C11.08 9.096 11.933 9.809 13.07 10.9C13.883 11.68 13.883 12.32 13.07 13.1C11.933 14.191 11.08 14.904 9.46 16.27L8.235 16.27C8.235 15.36 8.89 14.49 8.89 13.84Q8.89 13.225 8.26 13.225L8.26 10.775Q8.89 10.775 8.89 10.16C8.89 9.51 8.235 8.64 8.235 7.73Z"
        />
      </g>
      <g data-part="tail">
        <path data-fill="ink" d="M3.5 12H9.85" />
      </g>
    </AnimatedIcon>
  );
}
