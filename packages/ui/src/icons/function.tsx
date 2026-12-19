import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Function. */
export function FunctionIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="function">
      <path
        data-part="letter"
        data-fill="ink"
        d="M3.13 19.64C3.7 19.97 4.48 20.24 5.28 20.24C7.38 20.24 8.25 19.19 8.72 17.06L10.91 7.05C11.38 4.89 12.27 3.76 14.41 3.76C15.13 3.76 15.94 3.99 16.55 4.36"
      />
      <path data-part="crossbar" data-fill="ink" d="M6.4 9.88H14.1" />
      <path data-part="falling" data-fill="ink" d="M15.28 14.37L20.56 20.17" />
      <path data-part="rising" data-fill="ink" d="M15.28 20.17L20.56 14.37" />
    </AnimatedIcon>
  );
}
