import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat. */
export function ChatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M12 3.12C18.16 3.12 21.36 6 21.36 11.35C21.36 16.86 18.23 19.63 12 19.63C10.86 19.63 10.02 19.55 9.04 19.37C8.12 19.2 7.65 19.37 6.88 19.69L6.07 20.03C3.9 20.94 3.01 20.27 3.43 18.05L3.67 16.78C3.79 16.13 3.79 15.74 3.41 14.98C2.9 13.96 2.64 12.73 2.64 11.35C2.64 6 5.84 3.12 12 3.12Z"
        />
        <path
          data-part="left"
          data-fill="cutout"
          opacity="0"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M6 11.35v10"
        />
        <path
          data-part="first"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M7.8 11.35v10"
        />
        <path
          data-part="middle"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M12 11.35v10"
        />
        <path
          data-part="last"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M16.2 11.35v10"
        />
        <path
          data-part="right"
          data-fill="cutout"
          opacity="0"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M18 11.35v10"
        />
      </g>
    </AnimatedIcon>
  );
}
