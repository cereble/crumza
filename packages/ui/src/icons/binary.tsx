import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binary. */
export function BinaryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary">
      <path data-part="high" data-fill="ink" d="M5.27 5.87L6.54 4.65Q7.45 3.75 7.45 5.08V9.87M5.64 9.87H8.52" />
      <path
        data-part="upper"
        data-fill="ink"
        d="M16.95 4.23C18.8 4.23 19.39 4.86 19.39 6.67V7.43C19.39 9.24 18.8 9.87 16.95 9.87S14.51 9.24 14.51 7.43V6.67C14.51 4.86 15.1 4.23 16.95 4.23Z"
      />
      <path
        data-part="lower"
        data-fill="ink"
        d="M7.05 14.13C8.9 14.13 9.49 14.76 9.49 16.57V17.33C9.49 19.14 8.9 19.77 7.05 19.77S4.61 19.14 4.61 17.33V16.57C4.61 14.76 5.2 14.13 7.05 14.13Z"
      />
      <path
        data-part="low"
        data-fill="ink"
        d="M15.17 15.77L16.44 14.55Q17.35 13.65 17.35 14.98V19.77M15.54 19.77H18.42"
      />
    </AnimatedIcon>
  );
}
