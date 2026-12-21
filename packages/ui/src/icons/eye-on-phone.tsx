import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye on phone. */
export function EyeOnPhoneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-on-phone">
      <g data-part="phone">
        <path
          data-fill="solid"
          d="M9.85 2.9H14.15C17.84 2.9 19.5 4.56 19.5 8.25V15.75C19.5 19.44 17.84 21.1 14.15 21.1H9.85C6.16 21.1 4.5 19.44 4.5 15.75V8.25C4.5 4.56 6.16 2.9 9.85 2.9Z"
        />
        <path data-fill="cutout" d="M10.35 18.23h3.3" />
      </g>
      <g data-part="eye">
        <path
          data-fill="hole"
          d="M7.6 11.1C8.47 9.15 9.8 7.56 12 7.56S15.53 9.15 16.4 11.1C15.53 13.05 14.2 14.64 12 14.64S8.47 13.05 7.6 11.1Z"
        />
      </g>
      <g data-part="pupil">
        <circle data-fill="always" stroke="none" cx="12" cy="11.1" r="1.2" />
      </g>
    </AnimatedIcon>
  );
}
