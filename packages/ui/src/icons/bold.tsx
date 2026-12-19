import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bold. */
export function BoldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bold">
      <path data-part="letter" data-fill="ink" d="M5.45 4H10.82M7.42 4V20M5.45 20H10.82M7.42 11.75H10.82" />
      <path
        data-part="bowls"
        data-fill="ink"
        d="M9.49 4H13.2C16.28 4 17.48 5.12 17.48 7.88C17.48 10.63 16.28 11.75 13.2 11.75H9.49M13.2 11.75H13.81C17.19 11.75 18.64 12.94 18.64 15.89C18.64 18.82 17.19 20 13.81 20H9.49"
      />
    </AnimatedIcon>
  );
}
