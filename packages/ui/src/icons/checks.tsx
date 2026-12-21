import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Checks. */
export function ChecksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="checks">
      <path
        data-part="first"
        data-fill="ink"
        d="M2.55 12.75L4.68 14.88Q5.23 15.43 5.65 15.43Q6.07 15.43 6.62 14.88L14.6 6.9"
      />
      <path
        data-part="second"
        data-fill="ink"
        d="M11.65 15.15L13.18 16.68Q13.73 17.23 14.15 17.23Q14.57 17.23 15.12 16.68L21.45 10.35"
      />
      <path data-part="wake" opacity="0" d="M3 15.8l3.2-3.2" />
      <path data-part="streak" opacity="0" d="M5.75 18.5l2.35-2.35" />
      <path data-part="trail" opacity="0" d="M8.5 20.25l2.8-2.8" />
      <path data-part="echo" opacity="0" d="M12.3 20.5l1.9-1.9" />
    </AnimatedIcon>
  );
}
