import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Asterisk. */
export function AsteriskIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="asterisk">
      <path data-part="north" data-fill="ink" d="M12 12V3.58" />
      <path data-part="upper-right" data-fill="ink" d="M12 12C14.39 10.5 16.62 8.52 19.53 7.79" />
      <path data-part="lower-right" data-fill="ink" d="M12 12C14.39 13.5 16.62 15.48 19.53 16.21" />
      <path data-part="south" data-fill="ink" d="M12 12V20.42" />
      <path data-part="lower-left" data-fill="ink" d="M12 12C9.61 13.5 7.38 15.48 4.47 16.21" />
      <path data-part="upper-left" data-fill="ink" d="M12 12C9.61 10.5 7.38 8.52 4.47 7.79" />
    </AnimatedIcon>
  );
}
