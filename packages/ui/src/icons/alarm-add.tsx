import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Alarm add. */
export function AlarmAddIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="alarm-add">
      <g data-part="clock">
        <path data-part="left" data-fill="ink" d="M2.6 5.58C2.99 4.03 4.02 2.94 5.68 2.55" />
        <path data-part="right" data-fill="ink" d="M18.32 2.55C19.98 2.94 21.01 4.03 21.4 5.58" />
        <path data-fill="ink" d="M6.81 18.98 5.13 21.52M17.19 18.98 18.87 21.52" />
        <path
          data-fill="solid"
          d="M12 5.4C16.4 5.4 19.45 8.45 19.45 12.85S16.4 20.3 12 20.3 4.55 17.25 4.55 12.85 7.6 5.4 12 5.4Z"
        />
        <g data-part="hour">
          <path data-fill="cutout" d="M12 12.85H8.65" />
          <path data-part="hour-tail" data-fill="cutout" d="M12 12.85H15.35" />
        </g>
        <g data-part="minute">
          <path data-fill="cutout" d="M12 12.85V9.5" />
          <path data-part="minute-tail" data-fill="cutout" d="M12 12.85V16.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
