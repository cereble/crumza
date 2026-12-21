import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Horizontal bars. */
export function HorizontalBarsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="horizontal-bars">
      <path d="M2.4 2.15V21.85" />
      <path
        data-part="first"
        data-fill="solid"
        strokeLinecap="butt"
        d="M18.4 2.7H19.2C20.325 2.7 20.7 3.075 20.7 4.2V5C20.7 6.125 20.325 6.5 19.2 6.5H18.4"
      />
      <g data-part="first-sides">
        <path data-fill="solid" stroke="none" d="M6.24 2.7H20.16V6.5H6.24Z" />
        <path strokeLinecap="butt" d="M7.2 2.7H19.2M7.2 6.5H19.2" />
      </g>
      <path
        data-part="second"
        data-fill="solid"
        strokeLinecap="butt"
        d="M12.4 10.1H13.2C14.325 10.1 14.7 10.475 14.7 11.6V12.4C14.7 13.525 14.325 13.9 13.2 13.9H12.4"
      />
      <g data-part="second-sides">
        <path data-fill="solid" stroke="none" d="M6.72 10.1H13.68V13.9H6.72Z" />
        <path strokeLinecap="butt" d="M7.2 10.1H13.2M7.2 13.9H13.2" />
      </g>
      <path
        data-part="third"
        data-fill="solid"
        strokeLinecap="butt"
        d="M15.4 17.5H16.2C17.325 17.5 17.7 17.875 17.7 19V19.8C17.7 20.925 17.325 21.3 16.2 21.3H15.4"
      />
      <g data-part="third-sides">
        <path data-fill="solid" stroke="none" d="M6.48 17.5H16.92V21.3H6.48Z" />
        <path strokeLinecap="butt" d="M7.2 17.5H16.2M7.2 21.3H16.2" />
      </g>
      <path
        strokeLinecap="butt"
        data-fill="solid"
        d="M8 2.7H7.2C6.075 2.7 5.7 3.075 5.7 4.2V5C5.7 6.125 6.075 6.5 7.2 6.5H8M8 10.1H7.2C6.075 10.1 5.7 10.475 5.7 11.6V12.4C5.7 13.525 6.075 13.9 7.2 13.9H8M8 17.5H7.2C6.075 17.5 5.7 17.875 5.7 19V19.8C5.7 20.925 6.075 21.3 7.2 21.3H8"
      />
    </AnimatedIcon>
  );
}
