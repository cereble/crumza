import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rewind. */
export function RewindIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rewind">
      <path
        data-part="first"
        data-fill="solid"
        d="M21.64 10.38C21.64 7.93 20.49 7.25 18.39 8.51L15.42 10.28C13.44 11.46 13.44 12.54 15.42 13.72L18.39 15.49C20.49 16.75 21.64 16.07 21.64 13.62Z"
      />
      <path
        data-part="second"
        data-fill="solid"
        d="M10.32 10.38C10.32 7.93 9.17 7.25 7.07 8.51L4.1 10.28C2.12 11.46 2.12 12.54 4.1 13.72L7.07 15.49C9.17 16.75 10.32 16.07 10.32 13.62Z"
      />
    </AnimatedIcon>
  );
}
