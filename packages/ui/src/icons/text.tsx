import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Text. */
export function TextIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="text">
      <path data-part="shaft" data-fill="ink" strokeLinecap="butt" d="M12 4V20" />
      <path
        data-part="crown"
        data-fill="ink"
        d="M4.12 7.56V7.21C4.12 4.87 5.04 4 7.51 4H16.49C18.96 4 19.88 4.87 19.88 7.21V7.56"
      />
      <path data-part="serif" data-fill="ink" d="M8.57 20H15.43" />
      <path data-part="imprint" data-fill="ink" opacity="0" d="M5.7 20.6H18.3" />
    </AnimatedIcon>
  );
}
