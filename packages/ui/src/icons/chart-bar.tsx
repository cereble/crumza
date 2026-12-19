import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart bar. */
export function ChartBarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar">
      <path
        data-part="first"
        data-fill="solid"
        strokeLinecap="butt"
        d="M2.35 14.65V13.8C2.35 12.45 2.8 12 4.15 12H4.85C6.2 12 6.65 12.45 6.65 13.8V14.65"
      />
      <g data-part="first-sides">
        <path data-fill="solid" stroke="none" d="M2.35 13.32H6.65V19.08H2.35Z" />
        <path strokeLinecap="butt" d="M2.35 13.8V18.6M6.65 13.8V18.6" />
      </g>
      <path
        data-part="second"
        data-fill="solid"
        strokeLinecap="butt"
        d="M9.85 6.25V5.4C9.85 4.05 10.3 3.6 11.65 3.6H12.35C13.7 3.6 14.15 4.05 14.15 5.4V6.25"
      />
      <g data-part="second-sides">
        <path data-fill="solid" stroke="none" d="M9.85 4.08H14.15V19.92H9.85Z" />
        <path strokeLinecap="butt" d="M9.85 5.4V18.6M14.15 5.4V18.6" />
      </g>
      <path
        data-part="third"
        data-fill="solid"
        strokeLinecap="butt"
        d="M17.35 10.45V9.6C17.35 8.25 17.8 7.8 19.15 7.8H19.85C21.2 7.8 21.65 8.25 21.65 9.6V10.45"
      />
      <g data-part="third-sides">
        <path data-fill="solid" stroke="none" d="M17.35 8.7H21.65V19.5H17.35Z" />
        <path strokeLinecap="butt" d="M17.35 9.6V18.6M21.65 9.6V18.6" />
      </g>
      <path
        strokeLinecap="butt"
        data-fill="solid"
        d="M2.35 17.75V18.6C2.35 19.95 2.8 20.4 4.15 20.4H4.85C6.2 20.4 6.65 19.95 6.65 18.6V17.75M9.85 17.75V18.6C9.85 19.95 10.3 20.4 11.65 20.4H12.35C13.7 20.4 14.15 19.95 14.15 18.6V17.75M17.35 17.75V18.6C17.35 19.95 17.8 20.4 19.15 20.4H19.85C21.2 20.4 21.65 19.95 21.65 18.6V17.75"
      />
    </AnimatedIcon>
  );
}

/** Horizontal bars. */
export function ChartBarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar-2">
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

/** Bar chart tile. */
export function ChartBarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar-3">
      <path
        data-part="frame"
        data-fill="solid"
        d="M8.45 2.98H15.55C19.65 2.98 21.02 4.35 21.02 8.45V15.55C21.02 19.65 19.65 21.02 15.55 21.02H8.45C4.35 21.02 2.98 19.65 2.98 15.55V8.45C2.98 4.35 4.35 2.98 8.45 2.98Z"
      />
      <path data-part="climb" data-fill="cutout" d="M7.54 16.28V10.034" />
      <path data-part="dip" data-fill="cutout" d="M12 16.28V11.920" />
      <path data-part="peak" data-fill="cutout" d="M16.46 16.28V8.673" />
    </AnimatedIcon>
  );
}
