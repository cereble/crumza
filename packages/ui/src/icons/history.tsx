import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** History. */
export function HistoryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="history">
      <path
        data-part="arrow"
        data-fill="ink"
        d="M5.5 11.26C4.57 6.43 7.11 3.3 12 3.3A8.7 8.7 0 1 1 5.34 17.59M2.8 8.9 4.84 10.94Q5.5 11.6 6.16 10.94L8.2 8.9"
      />
      <path data-part="minute" data-fill="ink" d="M12 12V7.47" />
      <path data-part="hour" data-fill="ink" d="M12 12 15.005 13.735" />
    </AnimatedIcon>
  );
}
