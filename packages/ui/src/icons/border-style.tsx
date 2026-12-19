import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border style. */
export function BorderStyleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-style">
      <path
        data-part="top"
        data-fill="ink"
        pathLength="1"
        strokeDasharray=".6734 1"
        strokeDashoffset="-.1633"
        d="M2.91 8.46C2.91 5.02 3.3 5.02 5 5.02H19C20.7 5.02 21.09 5.02 21.09 8.46"
      />
      <path data-part="left" data-fill="ink" d="M4 12H6.7" />
      <path
        data-part="apply"
        data-fill="ink"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset=".695"
        d="M10.65 12H13.35Q13.8 12 13.8 11.55V6.14"
      />
      <path data-part="right" data-fill="ink" d="M17.3 12H20" />
      <path data-part="start" data-fill="ink" d="M4 18.98h.01" />
      <path data-part="near" data-fill="ink" d="M8 18.98h.01" />
      <path data-part="middle" data-fill="ink" d="M12 18.98h.01" />
      <path data-part="far" data-fill="ink" d="M16 18.98h.01" />
      <path data-part="end" data-fill="ink" d="M20 18.98h.01" />
    </AnimatedIcon>
  );
}
