import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mic off. */
export function MicOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic-off">
      <path data-fill="ink" d="M12 18.33V21.25" />
      <g data-part="pickup">
        <path
          data-fill="ink"
          d="M4.2 10.15C4.2 17.95 12.18 20.16 16.83 16.83M19.48 12.82C19.69 12.05 19.8 11.22 19.8 10.15"
        />
        <path
          data-fill="solid"
          d="M8.18 8.18V10.7C8.18 13.43 9.15 14.35 12 14.35C12.84 14.35 13.51 14.27 14.05 14.05M9.38 3.42C9.97 2.97 10.81 2.8 12 2.8C14.85 2.8 15.82 3.78 15.82 6.52V9.86Z"
        />
      </g>
      <path data-part="mute" data-fill="ink" d="M4.8 4.8L19.2 19.2" />
    </AnimatedIcon>
  );
}
