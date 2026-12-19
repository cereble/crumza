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

/** Password key. */
export function LoginIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login-2">
      <g data-part="key">
        <path d="M5.178 17.163C3.150 14.911 3.347 12.783 5.539 10.809C7.732 8.835 9.868 8.862 11.896 11.114C13.923 13.365 13.727 15.494 11.535 17.467C9.342 19.441 7.205 19.414 5.178 17.163Z" />
        <path
          data-fill="solid"
          stroke="none"
          d="M4.287 14.138a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1-8.5 0ZM6.487 14.138a2.05 2.05 0 1 0 4.1 0a2.05 2.05 0 1 0-4.1 0ZM10.173 8.857C11.517 9.571 11.834 9.521 12.704 8.738L14.343 10.559C13.474 11.342 13.390 11.652 13.961 13.063ZM14.770 10.174Q15.380 9.625 15.929 10.235L17.749 8.595Q17.201 7.986 17.810 7.437L15.598 8.036Z"
        />
        <path
          data-fill="always"
          stroke="none"
          d="M10.447 9.041C11.694 9.829 12.070 9.813 13.014 8.963L14.152 10.226C13.208 11.076 13.153 11.449 13.806 12.772ZM14.798 9.644Q15.408 9.096 15.956 9.705L17.220 8.567Q16.671 7.958 17.280 7.409L15.598 8.036Z"
        />
        <path
          data-fill="ink"
          d="M12.134 10.900L17.076 6.450C18.309 5.339 19.334 5.386 20.478 6.656L21.234 7.496M15.504 7.932L18.341 11.083"
        />
      </g>
      <circle data-part="first" data-fill="always" stroke="none" cx="6" cy="18" r="1.75" opacity="0" />
      <circle data-part="middle" data-fill="always" stroke="none" cx="12" cy="18" r="1.75" opacity="0" />
      <circle data-part="last" data-fill="always" stroke="none" cx="18" cy="18" r="1.75" opacity="0" />
    </AnimatedIcon>
  );
}

/** Passcode. */
export function LoginIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login-3">
      <path
        data-part="field"
        data-fill="solid"
        d="M8.97 5.09H15.03C19.76 5.09 22.04 7.14 22.04 12C22.04 16.86 19.76 18.91 15.03 18.91H8.97C4.24 18.91 1.96 16.86 1.96 12C1.96 7.14 4.24 5.09 8.97 5.09Z"
      />
      <path
        data-part="tick"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M8.736 10.215L10.36 11.71Q10.91 12.21 11.48 11.74L15.151 8.684L17.109 11.036L11.839 15.426L10.86 14.25L9.824 15.375L6.664 12.465Z"
      />
      <circle data-part="first" data-fill="hole" fill="currentColor" stroke="none" cx="6.09" cy="12" r="1.53" />
      <circle data-part="middle" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="1.53" />
      <circle data-part="last" data-fill="hole" fill="currentColor" stroke="none" cx="17.91" cy="12" r="1.53" />
    </AnimatedIcon>
  );
}
