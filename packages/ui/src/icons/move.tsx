import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Move. */
export function MoveIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="move">
      <path
        data-part="row"
        data-fill="ink"
        d="M3.68 12H20.32M5.76 9.31C4.84 9.95 4.27 10.78 3.75 11.38C3.36 11.83 3.36 12.17 3.75 12.62C4.27 13.22 4.84 14.05 5.76 14.69M18.24 9.31C19.16 9.95 19.73 10.78 20.25 11.38C20.64 11.83 20.64 12.17 20.25 12.62C19.73 13.22 19.16 14.05 18.24 14.69"
      />
      <path
        data-part="column"
        data-fill="ink"
        d="M12 3.68V20.32M9.31 5.76C9.95 4.84 10.78 4.27 11.38 3.75C11.83 3.36 12.17 3.36 12.62 3.75C13.22 4.27 14.05 4.84 14.69 5.76M9.31 18.24C9.95 19.16 10.78 19.73 11.38 20.25C11.83 20.64 12.17 20.64 12.62 20.25C13.22 19.73 14.05 19.16 14.69 18.24"
      />
    </AnimatedIcon>
  );
}
