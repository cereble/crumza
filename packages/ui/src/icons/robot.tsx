import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Robot. */
export function RobotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="robot">
      <g data-part="nod">
        <path data-fill="ink" d="M11.12 9.14V12.45" />
        <path
          data-fill="solid"
          d="M9.23 2.5H13.01C15.26 2.5 16.04 3.28 16.04 5.53V6.11C16.04 8.36 15.26 9.14 13.01 9.14H9.23C6.98 9.14 6.2 8.36 6.2 6.11V5.53C6.2 3.28 6.98 2.5 9.23 2.5Z"
        />
        <path data-fill="cutout" d="M9.42 5.46V6.18M12.82 5.46V6.18" />
      </g>
      <path data-part="balance" data-fill="ink" d="M7.24 14.41L3.48 16.23L4.03 19.95" />
      <path data-part="shoulder" data-fill="ink" d="M15 14.41H19.13" />
      <path data-part="wave" data-fill="ink" d="M19.13 14.41L21.3 11.08" />
      <path data-fill="ink" d="M9.04 18.15V21.47M13.2 18.15V21.47" />
      <path
        data-fill="surface"
        d="M9.76 12.45H12.48C14.44 12.45 15.11 13.12 15.11 15.08V15.52C15.11 17.48 14.44 18.15 12.48 18.15H9.76C7.8 18.15 7.13 17.48 7.13 15.52V15.08C7.13 13.12 7.8 12.45 9.76 12.45Z"
      />
      <path data-fill="cutout" d="M10.88 15.3H11.36" />
    </AnimatedIcon>
  );
}
