import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Phone off. */
export function PhoneOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-off">
      <path
        data-part="handset"
        data-fill="solid"
        d="M7.975 8.25C4.2 9.05 2.6 11 2.6 14.4C2.6 16.3 3.15 16.95 5.1 16.4L6.9 15.85C8.1 15.5 8.4 15 8.4 13.8V13Q8.4 11.8 10.25 11.5M12.65 7.75C18.65 7.85 21.4 10.1 21.4 14.4C21.4 16.3 20.85 16.95 18.9 16.4L18.55 16.3C17.65 16.05 17.35 15.45 16.65 14.05Q16.15 13.05 15.5 12.35L12.65 8.4Q12.2 7.75 12.65 7.75Z"
      />
      <path data-part="bar" data-fill="ink" d="M5 4L16.2 20" />
    </AnimatedIcon>
  );
}
