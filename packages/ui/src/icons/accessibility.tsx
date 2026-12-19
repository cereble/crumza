import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Accessibility. */
export function AccessibilityIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="accessibility">
      <path
        data-part="face"
        data-fill="solid"
        d="M9.94 4.3c0 -1.31 .75 -2.06 2.06 -2.06s2.06 .75 2.06 2.06 -.75 2.06 -2.06 2.06 -2.06 -.75 -2.06 -2.06Z"
      />
      <path data-part="spine" data-fill="ink" d="M12 11.77V15.22" />
      <path data-part="left-arm" data-fill="ink" d="M12 11.77C8.86 11.77 5.92 11.05 3.15 9.94" />
      <path data-part="right-arm" data-fill="ink" d="M12 11.77C15.14 11.77 18.08 11.05 20.85 9.94" />
      <path data-part="left-leg" data-fill="ink" d="M12 15.22C10.68 16.96 9.21 18.96 7.44 20.99" />
      <path data-part="right-leg" data-fill="ink" d="M12 15.22C13.32 16.96 14.79 18.96 16.56 20.99" />
    </AnimatedIcon>
  );
}
