import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bus. */
export function BusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus">
      <path data-part="rise" opacity="0" d="M14.2 21.28Q17 18.68 19.8 21.28" />
      <g data-part="shuttle">
        <path
          data-fill="solid"
          d="M3.15 9.27C3.15 6.24 4.24 5.14 7.35 5.14H14.39C17.57 5.14 18.7 5.99 19.46 9.06L20.62 13.51C21.07 15.24 20.39 16.1 18.5 16.1H5.85C3.86 16.1 3.15 15.33 3.15 13.47Z"
        />
        <path d="M3.15 10.81H19.87M8.49 5.21V10.81M14.01 5.21V10.81" />
        <path
          data-fill="hole"
          stroke="none"
          d="M4.46 9.26C4.46 7.1 5.1 6.49 6.92 6.49H7.18Q7.64 6.49 7.64 6.95V9.67Q7.64 10.15 7.16 10.15H4.94Q4.46 10.15 4.46 9.67ZM9.34 7.04Q9.34 6.49 9.89 6.49H12.61Q13.16 6.49 13.16 7.04V9.6Q13.16 10.15 12.61 10.15H9.89Q9.34 10.15 9.34 9.6ZM14.86 7.01Q14.86 6.49 15.33 6.49C17.01 6.49 17.61 7.21 18.11 9.48Q18.26 10.15 17.63 10.15H15.38Q14.86 10.15 14.86 9.63Z"
        />
        <circle data-fill="surface" cx="7" cy="16.4" r="2.05" />
        <circle data-fill="surface" cx="17" cy="16.4" r="2.05" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.78 16.4a1.22 1.22 0 1 0 2.44 0a1.22 1.22 0 1 0 -2.44 0M15.78 16.4a1.22 1.22 0 1 0 2.44 0a1.22 1.22 0 1 0 -2.44 0"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Double decker. */
export function BusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus-2">
      <g data-part="chassis">
        <g data-part="coach">
          <path
            data-fill="solid"
            d="M3.27 7.64C3.27 4.09 4.17 3.12 7.61 3.12H14.29C18.23 3.12 18.52 4.45 19.23 8.06L20.76 15.44C21.03 16.74 19.82 17.61 17.88 17.61H6.28C4.16 17.61 3.27 17.31 3.27 15.44Z"
          />
          <path data-fill="solid" d="M3.56 9.83H19.61" />
          <path data-fill="cutout" d="M6.49 6.46H7.47M10.76 6.46H11.78M15.06 6.46H16.03" />
          <path data-fill="cutout" d="M6.48 12.99H6.92M17.06 12.99H17.51" />
          <g data-part="left">
            <path data-fill="cutout" d="M10.65 16.24V12.89" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M13.35 16.24V12.89" />
          </g>
        </g>
        <circle cx="6.22" cy="19.37" r="2.02" data-fill="surface" />
        <circle cx="6.22" cy="19.37" r="1.15" data-fill="hole" stroke="none" />
        <circle cx="17.78" cy="19.37" r="2.02" data-fill="surface" />
        <circle cx="17.78" cy="19.37" r="1.15" data-fill="hole" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}

/** Bus front. */
export function BusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus-3">
      <path data-fill="ink" d="M7.5 18.52V21.45M16.5 18.52V21.45" />
      <g data-part="cab">
        <g data-part="left">
          <path d="M4.82 8.54C2.55 8.54 2.11 8.76 2.11 10.8V11.94" />
        </g>
        <g data-part="right">
          <path d="M19.18 8.54C21.45 8.54 21.89 8.76 21.89 10.8V11.94" />
        </g>
        <path
          data-fill="surface"
          d="M9.82 2.44H14.18C17.72 2.44 18.96 3.64 19.07 7.02L19.29 15.33C19.37 18.28 18.35 19.31 15.28 19.31H8.72C5.65 19.31 4.63 18.28 4.71 15.33L4.93 7.02C5.04 3.64 6.28 2.44 9.82 2.44Z"
        />
        <path data-fill="cutout" d="M9.37 5.11H14.63M7.71 16.66H9.01M14.99 16.66H16.29" />
        <path
          data-fill="solid"
          d="M4.94 8.14C7.88 7.52 16.12 7.52 19.06 8.14M4.88 13.37C7.3 14.09 16.7 14.09 19.12 13.37"
        />
        <path
          stroke="none"
          data-fill="hole"
          d="M9.91 7.71H14.09C16.01 7.71 17.32 8.18 17.32 9.95V11.65C17.32 13.51 16.05 13.91 14.09 13.91H9.91C7.95 13.91 6.68 13.51 6.68 11.65V9.95C6.68 8.18 7.99 7.71 9.91 7.71Z"
        />
        <g data-part="wiper">
          <path d="M12 13.91C10.92 13.04 10.06 12.3 9.41 11.11" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
