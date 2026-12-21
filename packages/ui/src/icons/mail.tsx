import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mail. */
export function MailIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mail">
      <g data-part="letter" opacity="0">
        <path
          data-fill="paper"
          d="M5.28 17.28V11.76C5.28 9.15 6.15 8.28 8.76 8.28H15.24C17.85 8.28 18.72 9.15 18.72 11.76V17.28"
        />
        <path d="M9.14 11.75H14.86" />
      </g>
      <path
        data-part="envelope"
        data-fill="surface"
        d="M7.72 5.77H16.28C20.09 5.77 21.4 7.08 21.4 10.89V13.11C21.4 16.92 20.09 18.23 16.28 18.23H7.72C3.91 18.23 2.6 16.92 2.6 13.11V10.89C2.6 7.08 3.91 5.77 7.72 5.77Z"
      />
      <path
        data-part="flap"
        data-fill="cutout"
        d="M6.24 9.91L9.7 12.51C11.35 13.75 12.65 13.75 14.3 12.51L17.76 9.91"
      />
    </AnimatedIcon>
  );
}
