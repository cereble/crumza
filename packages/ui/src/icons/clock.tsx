import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clock. */
export function ClockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M12 2.28C17.85 2.28 21.72 6.15 21.72 12C21.72 17.85 17.85 21.72 12 21.72C6.15 21.72 2.28 17.85 2.28 12C2.28 6.15 6.15 2.28 12 2.28Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 4.1C12.51 4.1 12.66 4.28 12.66 4.84S12.51 5.58 12 5.58S11.34 5.4 11.34 4.84S11.49 4.1 12 4.1ZM19.9 12C19.9 12.51 19.72 12.66 19.16 12.66S18.42 12.51 18.42 12S18.6 11.34 19.16 11.34S19.9 11.49 19.9 12ZM12 19.9C11.49 19.9 11.34 19.72 11.34 19.16S11.49 18.42 12 18.42S12.66 18.6 12.66 19.16S12.51 19.9 12 19.9ZM4.1 12C4.1 11.49 4.28 11.34 4.84 11.34S5.58 11.49 5.58 12S5.4 12.66 4.84 12.66S4.1 12.51 4.1 12Z"
        />
        <path data-part="minute" data-fill="cutout" d="M12 12V7.4" />
        <path data-part="hour" data-fill="cutout" d="M12 12L15.08305 13.78" />
        <circle fill="currentColor" stroke="none" data-fill="hole" cx="12" cy="12" r="1.11" />
      </g>
    </AnimatedIcon>
  );
}

/** Alarm. */
export function ClockIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock-2">
      <g data-part="case">
        <g data-part="left-bell">
          <path
            data-fill="solid"
            d="M3.08 7.01C1.84 4.44 4.56 1.86 7.04 3.3C7.76 3.72 7.63 4.15 7.04 4.65L4.33 7.16C3.77 7.68 3.36 7.62 3.08 7.01Z"
          />
        </g>
        <g data-part="right-bell">
          <path
            data-fill="solid"
            d="M20.92 7.01C22.16 4.44 19.44 1.86 16.96 3.3C16.24 3.72 16.37 4.15 16.96 4.65L19.67 7.16C20.23 7.68 20.64 7.62 20.92 7.01Z"
          />
        </g>
        <g data-part="hammer">
          <path d="M12 6.24V2.96" />
          <circle cx="12" cy="2.96" r="1.13" fill="currentColor" stroke="none" />
        </g>
        <path d="M7.57 19.88Q6.9 20.9 6.05 21.59M16.43 19.88Q17.1 20.9 17.95 21.59" />
        <path
          data-fill="solid"
          d="M12 6.24C16.42 6.24 19.35 9.17 19.35 13.59C19.35 18.01 16.42 20.94 12 20.94C7.58 20.94 4.65 18.01 4.65 13.59C4.65 9.17 7.58 6.24 12 6.24Z"
        />
        <path data-part="hour" data-fill="cutout" d="M12 13.59L10.32 16.5" />
        <path data-part="minute" data-fill="cutout" d="M12 13.59V9.34" />
        <circle data-fill="hole" cx="12" cy="13.59" r="1.04" fill="currentColor" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}

/** Hourglass. */
export function ClockIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock-3">
      <g data-part="glass">
        <path
          data-fill="solid"
          d="M6.6 4H17.4V6.65C17.4 9.55 14.58 10.56 14.58 12C14.58 13.44 17.4 14.45 17.4 17.35V20H6.6V17.35C6.6 14.45 9.42 13.44 9.42 12C9.42 10.56 6.6 9.55 6.6 6.65Z"
        />
        <path d="M5.85 4h0.75M17.4 4h0.75M5.85 20h0.75M17.4 20h0.75" />
      </g>
      <circle data-part="left" data-fill="hole" fill="currentColor" stroke="none" cx="10.2" cy="17.12" r="0.99" />
      <circle data-part="right" data-fill="hole" fill="currentColor" stroke="none" cx="13.8" cy="17.12" r="0.99" />
      <circle data-part="centre" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="15.12" r="0.99" />
    </AnimatedIcon>
  );
}
