import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hook. */
export function HookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hook">
      <path data-fill="solid" d="M5.54 3.04a2.46 2.46 0 1 1 0 4.92a2.46 2.46 0 1 1 0-4.92Z" />
      <path
        data-part="hook"
        data-fill="ink"
        d="M5.54 7.96V14.4C5.54 18.37 7.15 20.16 10.88 20.16C14.69 20.16 16.22 18.37 16.22 14.4V14.24Q16.22 13.06 15.29 13.85L12.99 15.81"
      />
      <path data-part="near" d="M13.95 9.65C15.23 8.51 17.21 8.51 18.49 9.65" />
      <path data-part="far" d="M11.7 6.65C14.28 4.39 18.16 4.39 20.74 6.65" />
    </AnimatedIcon>
  );
}
