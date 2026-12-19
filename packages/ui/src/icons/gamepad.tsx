import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gamepad. */
export function GamepadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gamepad">
      <path
        data-part="pad"
        data-fill="solid"
        d="M12 5.46C10.34 5.46 9.73 4.96 8.2 4.96C5.86 4.96 4.28 6.81 3.59 9.8C2.9 12.79 2.87 14.56 2.87 16.26C2.87 18.45 3.75 19.4 5.07 19.4C6.33 19.4 7.11 18.55 8.54 17.12C9.22 16.44 9.86 16.25 11.36 16.25H12.64C14.14 16.25 14.78 16.44 15.46 17.12C16.89 18.55 17.67 19.4 18.93 19.4C20.25 19.4 21.13 18.45 21.13 16.26C21.13 14.56 21.1 12.79 20.41 9.8C19.72 6.81 18.14 4.96 15.8 4.96C14.27 4.96 13.66 5.46 12 5.46Z"
      />
      <path data-part="arrows" data-fill="cutout" d="M6.52 10.56h3.68M8.36 8.72v3.68" />
      <path
        data-part="lower"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M14 11.07C14.802 11.07 15.18 11.448 15.18 12.25S14.802 13.43 14 13.43S12.82 13.052 12.82 12.25S13.198 11.07 14 11.07Z"
      />
      <path
        data-part="upper"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M16.7 7.82C17.502 7.82 17.88 8.198 17.88 9S17.502 10.18 16.7 10.18S15.52 9.802 15.52 9S15.898 7.82 16.7 7.82Z"
      />
    </AnimatedIcon>
  );
}
