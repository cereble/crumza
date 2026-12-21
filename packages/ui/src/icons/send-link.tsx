import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Send link. */
export function SendLinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-link">
      <path
        data-part="shell"
        data-fill="ink"
        d="M10.26 6.25H7.83C3.77 6.25 2.75 7.27 2.75 11.33V16.17C2.75 20.23 3.77 21.25 7.83 21.25H12.67C16.73 21.25 17.75 20.23 17.75 16.17V13.74"
      />
      <path data-part="lid" data-fill="ink" d="M13.55 2.75H16.17C20.23 2.75 21.25 3.77 21.25 7.83V10.45" />
      <path data-part="extension" data-fill="ink" d="M16.14 7.86L20.1 3.9" />
      <path data-part="arm" data-fill="ink" d="M12.61 11.39L16.57 7.43" />
      <path data-part="heel" data-fill="ink" d="M12.61 11.39L10.53 13.47" />
    </AnimatedIcon>
  );
}
