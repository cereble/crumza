import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Person off. */
export function PersonOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="person-off">
      <path
        data-part="portrait"
        data-fill="solid"
        d="M14.34 2.67C16.34 2.67 17.34 3.67 17.34 5.71C17.34 7.62 16.16 8.65 14.34 8.65C12.52 8.65 11.34 7.62 11.34 5.71C11.34 3.67 12.34 2.67 14.34 2.67Z"
      />
      <path
        data-part="shoulders"
        data-fill="solid"
        d="M9.25 14.28C12.96 15.78 13.86 18.47 13.07 20.42C12.53 21.77 11.58 21.85 10.21 21.29L3.68 18.66C2.31 18.1 1.68 17.39 2.23 16.04C3.02 14.08 5.53 12.78 9.25 14.28Z"
      />
      <path data-part="near" d="M4.12 4.12L12 12" />
      <path data-part="far" d="M12 12L19.88 19.88" />
    </AnimatedIcon>
  );
}
