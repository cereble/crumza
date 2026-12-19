import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Text wrap. */
export function TextWrapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="text-wrap">
      <path data-part="heading" data-fill="ink" d="M3.6 4.2H20.4" />
      <path
        data-part="carriage"
        data-fill="ink"
        d="M3.6 9.4H15.6C18.84 9.4 20.4 10.58 20.4 13.5S18.84 17.5 15.6 17.5H12.14M14.68 14.65L12.88 16.31Q12.14 17 12.14 17.5T12.88 18.69L14.68 20.35"
      />
      <path data-part="word" data-fill="ink" d="M3.6 17.5H7" />
    </AnimatedIcon>
  );
}
