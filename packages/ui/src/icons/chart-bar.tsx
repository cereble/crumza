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
