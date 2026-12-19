import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Printer. */
export function PrinterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="printer">
      <path
        data-part="feed"
        data-fill="ink"
        d="M6.45 8.98V5.73C6.45 3.38 7.18 2.65 9.53 2.65H14.47C16.82 2.65 17.55 3.38 17.55 5.73V8.98"
      />
      <path
        data-part="print"
        data-fill="ink"
        d="M6.45 12.55V18.8C6.45 20.74 7.06 21.35 9 21.35H15C16.94 21.35 17.55 20.74 17.55 18.8V12.55"
      />
      <path data-part="text" d="M10.18 17.33H13.82" />
      <path
        data-part="case"
        data-fill="surface"
        d="M6.45 16.54C3.3 16.54 2.32 15.5 2.32 12.24V12.03C2.32 8.81 3.38 7.75 6.6 7.75H17.4C20.62 7.75 21.68 8.81 21.68 12.03V12.24C21.68 15.5 20.7 16.54 17.55 16.54V15.58Q17.55 13.85 15.82 13.85H8.18Q6.45 13.85 6.45 15.58Z"
      />
      <path data-part="head" data-fill="cutout" d="M6.48 10.8H8.27" />
    </AnimatedIcon>
  );
}
