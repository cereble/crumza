import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Alarm. */
export function AlarmIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="alarm">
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
