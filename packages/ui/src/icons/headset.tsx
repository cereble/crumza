import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Headset. */
export function HeadsetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="headset">
      <path data-fill="ink" d="M4.65 10.18V9.7C4.65 5.01 7.13 2.72 12 2.72C16.87 2.72 19.35 5.01 19.35 9.7V10.18" />
      <path
        data-part="left"
        data-fill="solid"
        d="M5.42 10.18H5.54C7.27 10.18 7.86 10.8 7.86 12.5V14.44C7.86 16.14 7.27 16.76 5.54 16.76H5.42C3.69 16.76 3.1 16.14 3.1 14.44V12.5C3.1 10.8 3.69 10.18 5.42 10.18Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M18.46 10.18H18.58C20.31 10.18 20.9 10.8 20.9 12.5V14.44C20.9 16.14 20.31 16.76 18.58 16.76H18.46C16.73 16.76 16.14 16.14 16.14 14.44V12.5C16.14 10.8 16.73 10.18 18.46 10.18Z"
      />
      <g data-part="mic">
        <path d="M18.52 16.76C18.65 19.28 17.27 20.53 14.9 20.53H12.79" />
        <circle data-fill="always" cx="12.79" cy="20.53" r="0.84" />
      </g>
    </AnimatedIcon>
  );
}
