import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Virus. */
export function VirusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="virus">
      <path data-part="top" data-fill="ink" d="M12 7.84L12 2.6M10.87 2.81Q12 2.39 13.13 2.81" />
      <path data-part="upper-right" data-fill="ink" d="M15.6 9.92L20.14 7.3M19.39 6.43Q20.32 7.19 20.52 8.38" />
      <path data-part="lower-right" data-fill="ink" d="M15.6 14.08L20.14 16.7M20.52 15.62Q20.32 16.81 19.39 17.57" />
      <path data-part="bottom" data-fill="ink" d="M12 16.16L12 21.4M13.13 21.19Q12 21.61 10.87 21.19" />
      <path data-part="lower-left" data-fill="ink" d="M8.4 14.08L3.86 16.7M4.61 17.57Q3.68 16.81 3.48 15.62" />
      <path data-part="upper-left" data-fill="ink" d="M8.4 9.92L3.86 7.3M3.48 8.38Q3.68 7.19 4.61 6.43" />
      <path
        data-fill="surface"
        d="M12 7.05C15.3 7.05 16.95 8.7 16.95 12S15.3 16.95 12 16.95S7.05 15.3 7.05 12S8.7 7.05 12 7.05Z"
      />
      <g data-part="spots" data-fill="hole" fill="currentColor" stroke="none">
        <circle cx="10.04" cy="11.64" r="1" />
        <circle cx="13.14" cy="10.31" r="1" />
        <circle cx="12.82" cy="13.89" r="1" />
      </g>
    </AnimatedIcon>
  );
}
