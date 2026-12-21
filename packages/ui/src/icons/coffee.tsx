import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Coffee. */
export function CoffeeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee">
      <path
        data-part="drop"
        opacity="0"
        fill="currentColor"
        stroke="none"
        d="M9.7 2.08C10.12 2.08 11.86 4.02 11.86 5.02C11.86 7.62 7.54 7.62 7.54 5.02C7.54 4.02 9.28 2.08 9.7 2.08Z"
      />
      <g data-part="cup">
        <path data-fill="ink" d="M15.7 11H17.85C20.24 11 21.45 11.89 21.45 13.75C21.45 16.18 19.53 17.52 15.15 17.52" />
        <path
          data-fill="surface"
          d="M5 9.5H14.4C16.24 9.5 16.85 10.17 16.76 11.95L16.66 13.94C16.42 18.47 14.5 20.6 9.7 20.6S2.98 18.47 2.74 13.94L2.64 11.95C2.55 10.17 3.16 9.5 5 9.5Z"
        />
        <path data-fill="cutout" d="M6.3 13.45C6.37 15.43 6.82 16.32 8.45 16.76" />
      </g>
      <path data-part="steam" d="M7.16 6.21C7.76 4.67 5.89 4.25 6.76 2.51" />
      <path data-part="curl" d="M12.56 6.21C13.16 4.67 11.29 4.25 12.16 2.51" />
    </AnimatedIcon>
  );
}
