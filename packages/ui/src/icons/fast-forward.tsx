import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fast forward. */
export function FastForwardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fast-forward">
      <path
        data-part="first"
        data-fill="solid"
        d="M2.36 10.38C2.36 7.93 3.51 7.25 5.61 8.51L8.58 10.28C10.56 11.46 10.56 12.54 8.58 13.72L5.61 15.49C3.51 16.75 2.36 16.07 2.36 13.62Z"
      />
      <path
        data-part="second"
        data-fill="solid"
        d="M13.68 10.38C13.68 7.93 14.83 7.25 16.93 8.51L19.9 10.28C21.88 11.46 21.88 12.54 19.9 13.72L16.93 15.49C14.83 16.75 13.68 16.07 13.68 13.62Z"
      />
    </AnimatedIcon>
  );
}
