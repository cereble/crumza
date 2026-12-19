import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bell off. */
export function BellOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell-off">
      <g data-part="shell">
        <path
          data-fill="solid"
          d="M6.45 6.45C5.68 7.65 5.43 9 5.25 10.75C5 13.04 3.4 13.4 3.4 14.96C3.4 16.76 4.88 16.95 12 16.95Q15.55 16.95 16.88 16.88M9 3.5Q10.3 2.8 12 2.8C16.74 2.8 18.42 6 18.75 10.75C18.88 12.6 19.93 13.2 20.35 14.85"
        />
        <path data-fill="solid" stroke="none" d="M8.4 4.1 10 3.55Q17 4 18.8 11.5L19.75 15.45Z" />
      </g>
      <path data-part="striker" data-fill="ink" d="M9.9 20.56C10.95 21.74 13.05 21.74 14.1 20.56" />
      <path data-part="bar" data-fill="ink" d="M3.7 3.7 20.3 20.3" />
    </AnimatedIcon>
  );
}
