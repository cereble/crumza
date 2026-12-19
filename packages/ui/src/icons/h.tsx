import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** H. */
export function HIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="h">
      <path data-part="ascender" data-fill="ink" d="M6.6 4V20" />
      <path
        data-part="shoulder"
        data-fill="ink"
        d="M6.6 14.8C6.6 12.56 7.56 11.6 9.8 11.6H14.2C16.44 11.6 17.4 12.56 17.4 14.8v2"
      />
      <path data-part="downstroke" data-fill="ink" d="M17.4 4V12.55" />
      <path data-part="foot" data-fill="ink" d="M17.4 11.45V20" />
    </AnimatedIcon>
  );
}
