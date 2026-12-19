import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pointer. */
export function PointerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pointer">
      <g data-part="hand">
        <path
          data-fill="solid"
          d="M8.54 12.5V4.92a1.93 1.93 0 0 1 3.86 0V10.22C13 8.61 16.01 8.86 16.34 11.13C17.98 10.1 20.12 11.1 20.12 13.55C20.12 15.15 19.94 16.72 19.55 18.42C19.02 20.53 17.97 21.01 15.24 21.01H12.61C9.98 21.01 9.02 20.68 7.42 18.82L3.4 14.1C1.64 12 4.31 9.85 6.28 11.45L7.67 12.67Q8.54 13.43 8.54 12.5ZM12.4 10.22V11.28M16.34 11.13V12.19"
        />
        <path data-fill="cutout" d="M12.4 11.28V13.68M16.34 12.19V14.45" />
      </g>
      <path
        data-part="key"
        data-fill="solid"
        d="M19.04 1.95C20.42 1.95 20.88 2.4 20.88 3.88V4.36C20.88 5.84 20.42 6.29 19.04 6.29S17.2 5.84 17.2 4.36V3.88C17.2 2.4 17.66 1.95 19.04 1.95Z"
      />
    </AnimatedIcon>
  );
}
