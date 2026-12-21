import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Expand. */
export function ExpandIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand">
      <path data-part="heads" data-fill="ink" d="M13.8 4.24H17.46C19.208 4.24 19.76 4.792 19.76 6.54V10.2" />
      <path
        data-part="heads"
        data-mirror=""
        data-fill="ink"
        d="M10.2 19.76H6.54C4.792 19.76 4.24 19.208 4.24 17.46V13.8"
      />
      <path data-part="shafts" data-fill="ink" d="M14.2 9.8L19.16 4.84" />
      <path data-part="shafts" data-mirror="" data-fill="ink" d="M9.8 14.2L4.84 19.16" />
      <path data-part="corners" data-fill="ink" opacity="0" d="M10.2 4.24H6.54C4.792 4.24 4.24 4.792 4.24 6.54V10.2" />
      <path
        data-part="corners"
        data-mirror=""
        data-fill="ink"
        opacity="0"
        d="M13.8 19.76H17.46C19.208 19.76 19.76 19.208 19.76 17.46V13.8"
      />
    </AnimatedIcon>
  );
}
