import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User. */
export function UserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user">
      <path
        data-part="portrait"
        data-fill="solid"
        d="M12 2.95C14.55 2.95 15.98 4.49 15.98 6.93C15.98 9.46 14.53 11.09 12 11.09C9.47 11.09 8.02 9.46 8.02 6.93C8.02 4.49 9.45 2.95 12 2.95Z"
      />
      <path
        data-part="bust"
        data-fill="solid"
        d="M12 14.83C16.68 14.83 19.46 16.45 19.46 19.05C19.46 20.56 18.71 21.02 16.29 21.02H7.71C5.29 21.02 4.54 20.56 4.54 19.05C4.54 16.45 7.32 14.83 12 14.83Z"
      />
      <path
        data-part="palm"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M17.51 9.36L16.61 5.67C16.41 4.79 17.65 4.52 17.85 5.36L18.55 7.91Q18.61 8.13 18.77 8.09Q18.92 8.05 18.9 7.84L18.54 4.61C18.44 3.63 19.79 3.5 19.87 4.49L20.06 7.64Q20.07 7.9 20.24 7.89Q20.41 7.88 20.43 7.66L20.73 5.09C20.85 4.27 22.09 4.42 21.97 5.29L21.5 8.2Q21.45 8.44 21.61 8.47Q21.75 8.5 21.84 8.28L22.23 6.92C22.52 6.18 23.57 6.54 23.29 7.34L22.3 10.88C21.83 12.38 21.04 13.16 19.62 13.16C18.41 13.16 17.81 12.59 17.05 11.67L15.37 9.47C14.75 8.55 15.81 7.89 16.49 8.5L17.3 9.46Q17.59 9.76 17.51 9.36Z"
      />
    </AnimatedIcon>
  );
}
