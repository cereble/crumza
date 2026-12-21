import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hourglass. */
export function HourglassIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hourglass">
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
