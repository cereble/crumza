import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Password key. */
export function PasswordKeyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="password-key">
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
