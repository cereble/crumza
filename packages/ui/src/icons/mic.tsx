import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mic. */
export function MicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic">
      <g data-part="pickup">
        <path
          data-fill="solid"
          d="M12 2.85C14.72 2.85 15.65 3.78 15.65 6.5V10.65C15.65 13.37 14.72 14.3 12 14.3C9.28 14.3 8.35 13.37 8.35 10.65V6.5C8.35 3.78 9.28 2.85 12 2.85Z"
        />
        <path data-fill="cutout" d="M12.3 6.25H14.55M12.3 10.75H14.55" />
      </g>
      <path data-fill="ink" d="M4.25 11.15C4.25 20.35 19.75 20.35 19.75 11.15M12 18.05V21.5" />
      <path data-part="levels" opacity="0" d="M5.2 4.15V7.35M18.8 4.15V7.35" />
      <path data-part="echo" opacity="0" d="M2.15 4.8V6.7M21.85 4.8V6.7" />
    </AnimatedIcon>
  );
}
