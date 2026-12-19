import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Infinity. */
export function InfinityIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="infinity">
      <path
        data-part="west"
        data-fill="ink"
        d="M12 12C10.21 10.02 8.58 7.14 6.21 7.14C3.83 7.14 2.45 9.04 2.45 12S3.83 16.86 6.21 16.86C8.58 16.86 10.21 13.98 12 12"
      />
      <path
        data-part="east"
        data-fill="ink"
        d="M12 12C13.79 13.98 15.42 16.86 17.79 16.86C20.17 16.86 21.55 14.96 21.55 12S20.17 7.14 17.79 7.14C15.42 7.14 13.79 10.02 12 12"
      />
    </AnimatedIcon>
  );
}
