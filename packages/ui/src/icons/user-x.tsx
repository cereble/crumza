import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User x. */
export function UserXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-x">
      <path
        data-part="face"
        data-fill="solid"
        d="M8.89 2.9C11.4 2.9 12.66 4.18 12.66 6.54C12.66 9.08 11.29 10.66 8.89 10.66C6.49 10.66 5.12 9.08 5.12 6.54C5.12 4.18 6.38 2.9 8.89 2.9Z"
      />
      <path
        data-part="bust"
        data-fill="solid"
        d="M8.89 14.29C13.21 14.29 15.64 16.12 15.64 18.88C15.64 20.62 14.69 21.12 12.61 21.12H5.17C3.25 21.12 2.44 20.62 2.44 18.88C2.44 16.12 4.57 14.29 8.89 14.29Z"
      />
      <path data-part="fall" data-fill="ink" d="M16.36 5.95C18.097 7.267 19.203 9.213 20.94 10.53" />
      <path data-part="rise" data-fill="ink" d="M16.36 10.53C17.677 8.793 19.623 7.687 20.94 5.95" />
    </AnimatedIcon>
  );
}
