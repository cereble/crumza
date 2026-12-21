import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Share tray. */
export function ShareTrayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share-tray">
      <g data-part="pocket">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.92 10.69C5.43 10.69 4.63 11.84 4.63 14.74V15.76C4.63 20.28 5.1 21.25 9.63 21.25H14.37C18.9 21.25 19.37 20.28 19.37 15.76V14.74C19.37 11.84 18.57 10.69 17.08 10.69H16.23C16.23 15.41 15.66 18.14 12 18.14C8.34 18.14 7.77 15.41 7.77 10.69Z"
        />
        <path d="M6.92 10.69C5.43 10.69 4.63 11.84 4.63 14.74V15.76C4.63 20.28 5.1 21.25 9.63 21.25H14.37C18.9 21.25 19.37 20.28 19.37 15.76V14.74C19.37 11.84 18.57 10.69 17.08 10.69" />
      </g>
      <path
        data-part="pointer"
        data-fill="ink"
        d="M12 3.26V14.18M8.5 6.15C9.48 5.14 10.29 4.34 11.09 3.62Q12 2.8 12.91 3.62C13.71 4.34 14.52 5.14 15.5 6.15"
      />
    </AnimatedIcon>
  );
}
