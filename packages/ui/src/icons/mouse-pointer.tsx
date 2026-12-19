import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mouse pointer. */
export function MousePointerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mouse-pointer">
      <path
        data-part="cursor"
        data-fill="solid"
        d="M5.46 4.1L19.23 9.27C20.96 9.92 20.92 10.8 19.14 11.3L16.92 11.92C16.16 12.14 15.89 13.17 16.45 13.73L19.61 16.89C20.53 17.81 20.53 18.22 19.61 19.14L19.14 19.61C18.22 20.53 17.81 20.53 16.89 19.61L13.73 16.45C13.17 15.89 12.14 16.16 11.92 16.92L11.3 19.14C10.8 20.92 9.92 20.96 9.27 19.23L4.1 5.46C3.38 3.54 3.54 3.38 5.46 4.1Z"
      />
    </AnimatedIcon>
  );
}
