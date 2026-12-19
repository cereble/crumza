import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Strikethrough. */
export function StrikethroughIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="strikethrough">
      <path
        data-part="upper"
        data-fill="ink"
        d="M17.14 6.16C16.31 4.63 14.87 4 12.04 4C8.45 4 6.83 5.19 6.83 7.1C6.83 9.29 8.86 9.74 10.48 10.85L12 12"
      />
      <path
        data-part="lower"
        data-fill="ink"
        d="M12 12 13.52 13.15C15.26 14.39 17.42 14.82 17.42 16.96C17.42 18.91 15.68 20 11.92 20C9.12 20 7.46 19.19 6.54 17.52"
      />
      <path data-part="bar" data-fill="ink" d="M4.09 12H19.91" />
    </AnimatedIcon>
  );
}
