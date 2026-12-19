import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Braces. */
export function BracesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="braces">
      <path
        data-part="opening-brace"
        data-fill="ink"
        d="M8.94 3.68C6.66 3.72 6.4 4.89 6.4 7.1C6.4 10.46 6.28 11.31 3.55 12C6.28 12.69 6.4 13.54 6.4 16.9C6.4 19.11 6.66 20.28 8.94 20.32"
      />
      <path
        data-part="closing-brace"
        data-fill="ink"
        d="M15.06 3.68C17.34 3.72 17.6 4.89 17.6 7.1C17.6 10.46 17.72 11.31 20.45 12C17.72 12.69 17.6 13.54 17.6 16.9C17.6 19.11 17.34 20.28 15.06 20.32"
      />
      <path data-part="cursor" data-fill="ink" opacity="0" d="M12 8.83V15.17" />
    </AnimatedIcon>
  );
}
