import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart area. */
export function ChartAreaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-area">
      <g data-part="axes">
        <path data-fill="ink" d="M2.72 3.81V16.86C2.72 19.82 3.72 20.87 6.6 20.87H21.12" />
        <path
          data-fill="solid"
          d="M7.05 12.11V14.89C7.05 16.09 7.51 16.55 8.71 16.55H19.15C20.35 16.55 20.81 16.09 20.81 14.89V12.11"
        />
        <g data-part="area">
          <path
            data-fill="solid"
            d="M7.05 13.39V10.41C7.05 9.78 7.19 9.36 7.69 8.87L9.21 7.55C10.24 6.69 10.94 6.79 11.93 7.74L13.29 9.09C14.17 9.99 14.78 10 15.67 8.98L18.74 5.25C19.84 4.01 20.81 4.39 20.81 6.15V13.39"
          />
          <g data-part="marker" opacity="0">
            <circle data-fill="paper" cx="10.482" cy="6.962" r="1.58" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
