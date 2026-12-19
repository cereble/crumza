import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cash. */
export function CashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cash">
      <path
        data-part="third"
        opacity="0"
        d="M5.5 20.63C6.22 21.02 7.43 21.06 9.86 21.06H14.14C16.57 21.06 17.78 21.02 18.5 20.63"
      />
      <path
        data-part="second"
        opacity="0"
        d="M3.99 16.83C4.8 17.54 5.97 17.6 8.19 17.6H15.81C18.03 17.6 19.2 17.54 20.01 16.83"
      />
      <g data-part="note">
        <path
          data-fill="solid"
          d="M7.16 6.29H16.84C20.25 6.29 21.25 7.31 21.25 10.7V13.3C21.25 16.69 20.25 17.71 16.84 17.71H7.16C3.75 17.71 2.75 16.69 2.75 13.3V10.7C2.75 7.31 3.75 6.29 7.16 6.29Z"
        />
        <circle data-fill="hole" cx="12" cy="12" r="2.39" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.22" cy="12" r="1.26" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="17.78" cy="12" r="1.26" />
      </g>
    </AnimatedIcon>
  );
}
