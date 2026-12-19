import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Timer. */
export function TimerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="timer">
      <path
        data-fill="solid"
        d="M12 5.7C16.76 5.7 20.05 8.99 20.05 13.75C20.05 18.51 16.76 21.8 12 21.8C7.24 21.8 3.95 18.51 3.95 13.75C3.95 8.99 7.24 5.7 12 5.7Z"
      />
      <path d="M12 4.1V5.7M17.81 7.94L18.92 6.83" />
      <g data-part="start">
        <path data-fill="ink" d="M9.65 2.35H14.35" />
        <path d="M12 2.35V4.1" />
      </g>
      <g data-part="stop">
        <path data-fill="ink" d="M19.45 4.72L21.03 6.3" />
        <path d="M20.24 5.51L19.06 6.69" />
      </g>
      <path data-part="hand" data-fill="cutout" d="M12 13.75L15.25 10.5" />
      <circle data-fill="cutout" cx="12" cy="13.75" r="0.5" />
    </AnimatedIcon>
  );
}
