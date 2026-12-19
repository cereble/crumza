import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Helicopter. */
export function HelicopterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="helicopter">
      <g data-part="cabin">
        <path d="M13.2 5.7V8.81M8.36 12.12L4.8 11.41C3.88 11.23 3.58 10.86 3.36 10.08L2.78 7.82" />
        <path d="M12.07 16.74L11.47 20.12M16.51 16.78L17.11 20.12M9.36 20.35H17.92Q19.25 20.35 19.91 19.56" />
        <path
          data-fill="solid"
          d="M8.62 12.08C8.62 10.02 9.91 8.97 12.03 8.97H14.76C18.22 8.97 20.68 10.93 20.68 13.7C20.68 15.54 19.45 16.6 17.08 16.6H13.32C10.56 16.6 8.62 14.99 8.62 12.08Z"
        />
        <path d="M14.32 9.24V11.28C14.32 12.73 14.86 13.25 16.32 13.25H20.43" />
        <path
          data-fill="hole"
          stroke="none"
          d="M14.94 10.63Q14.94 10.09 15.55 10.15C17.45 10.33 18.9 11.43 19.38 13.01Q19.54 13.59 18.95 13.59H16.53C15.33 13.59 14.94 13.16 14.94 12.02Z"
        />
      </g>
      <path data-part="port" d="M6.78 5.45H13.62" />
      <path data-part="starboard" d="M12.78 5.45H19.62" />
    </AnimatedIcon>
  );
}
