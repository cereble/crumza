import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Phone. */
export function PhoneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone">
      <path
        data-part="receiver"
        data-fill="solid"
        d="M3.25 6.48C3.25 4.04 4.01 3.25 6.24 3.25H6.82C8.17 3.25 8.64 3.67 9.11 5.05L9.97 7.55Q10.39 8.78 9.3 9.68Q8.21 10.58 8.75 11.56C9.61 13.12 10.88 14.39 12.44 15.25Q13.42 15.79 14.32 14.7Q15.22 13.61 16.45 14.03L18.95 14.89C20.33 15.36 20.75 15.83 20.75 17.18V17.76C20.75 19.99 19.96 20.75 17.52 20.75C10 20.75 3.25 14 3.25 6.48Z"
      />
      <path data-part="tone" data-fill="ink" d="M14.26 7.71Q15.91 8.09 16.29 9.74" />
      <path data-part="echo" data-fill="ink" d="M14.16 3.23C17.79 3.62 20.38 6.21 20.77 9.84" />
    </AnimatedIcon>
  );
}

/** Mobile. */
export function PhoneIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-2">
      <g data-part="device">
        <path
          data-fill="solid"
          d="M10.86 2.85H13.14C16.66 2.85 17.52 3.8 17.52 7.23V16.77C17.52 20.2 16.66 21.15 13.14 21.15H10.86C7.34 21.15 6.48 20.2 6.48 16.77V7.23C6.48 3.8 7.34 2.85 10.86 2.85Z"
        />
        <path data-fill="hole" fill="currentColor" d="M10.9 6.31h2.2a.22 .22 0 1 1 0 .44h-2.2a.22 .22 0 1 1 0 -.44Z" />
        <path data-fill="hole" fill="currentColor" d="M11.4 17.2a.6 .6 0 1 0 1.2 0 .6 .6 0 1 0 -1.2 0Z" />
      </g>
      <path data-part="left" opacity="0" d="M2.88 9.3Q2.17 12 2.88 14.7" />
      <path data-part="right" opacity="0" d="M21.12 9.3Q21.83 12 21.12 14.7" />
    </AnimatedIcon>
  );
}

/** Call in circle. */
export function PhoneIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-3">
      <circle data-part="dial" data-fill="solid" cx="12" cy="12" r="9.82" />
      <path
        data-part="call"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M9.879 14.121C7.731 11.974 6.589 9.417 7.634 7.776C8.021 7.173 8.571 6.718 9.24 6.469Q10.272 6.086 10.716 7.025L11.371 8.415Q11.788 9.299 11.084 9.84Q10.339 10.409 10.87 11.125C11.428 11.881 12.119 12.572 12.875 13.13Q13.591 13.661 14.16 12.916Q14.701 12.212 15.585 12.629L16.975 13.284Q17.914 13.728 17.531 14.76C17.282 15.429 16.827 15.979 16.224 16.366C14.583 17.411 12.026 16.269 9.879 14.121Z"
      />
      <path data-part="voice" data-fill="cutout" opacity="0" d="M12.771 9.631Q14.128 9.872 14.369 11.229" />
      <path data-part="reply" data-fill="cutout" opacity="0" d="M13.655 6.216Q17.07 6.93 17.784 10.345" />
    </AnimatedIcon>
  );
}
