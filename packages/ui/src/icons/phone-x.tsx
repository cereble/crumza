import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Phone x. */
export function PhoneXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-x">
      <path
        data-part="handset"
        data-fill="solid"
        d="M7.196 16.804C3.774 13.381 2.452 7.802 6.023 4.231C7.621 2.633 8.427 2.845 9.311 4.564L10.004 5.893C10.633 7.102 10.286 7.816 9.226 8.552L8.398 9.125C6.991 10.093 8.292 11.974 10.159 13.841C12.026 15.708 13.907 17.009 14.875 15.602L15.448 14.774C16.184 13.714 16.898 13.367 18.107 13.996L19.436 14.689C21.155 15.573 21.367 16.379 19.769 17.977C16.198 21.548 10.619 20.226 7.196 16.804Z"
      />
      <path data-part="decline" data-fill="ink" d="M15.46 4.02L19.98 8.54M19.98 4.02L15.46 8.54" />
    </AnimatedIcon>
  );
}
