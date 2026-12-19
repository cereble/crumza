import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rows. */
export function RowsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rows">
      <path
        data-part="top"
        data-fill="solid"
        d="M4.65 4.55C4.65 2.58 5.65 1.81 7.81 1.81H16.19C18.35 1.81 19.35 2.58 19.35 4.55C19.35 5.61 18.93 6.03 17.79 6.03H6.21C5.07 6.03 4.65 5.61 4.65 4.55Z"
      />
      <path
        data-part="middle"
        data-fill="solid"
        d="M4.65 11.73V12.27C4.65 13.54 5.22 14.11 6.49 14.11H17.51C18.78 14.11 19.35 13.54 19.35 12.27V11.73C19.35 10.46 18.78 9.89 17.51 9.89H6.49C5.22 9.89 4.65 10.46 4.65 11.73Z"
      />
      <path
        data-part="bottom"
        data-fill="solid"
        d="M4.65 19.45C4.65 21.42 5.65 22.19 7.81 22.19H16.19C18.35 22.19 19.35 21.42 19.35 19.45C19.35 18.39 18.93 17.97 17.79 17.97H6.21C5.07 17.97 4.65 18.39 4.65 19.45Z"
      />
    </AnimatedIcon>
  );
}
