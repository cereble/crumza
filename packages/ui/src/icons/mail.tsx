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

/** Envelope with letter. */
export function MailIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mail-2">
      <path
        data-part="flap"
        data-fill="paper"
        d="M2.23 14.33V11.2C2.23 10.29 2.6 9.78 3.9 8.91L5.89 7.68C7.82 6.29 8.9 6.16 12 6.16C15.1 6.16 16.18 6.29 18.11 7.68L20.1 8.91C21.4 9.78 21.77 10.29 21.77 11.2V14.33"
      />
      <g data-part="letter">
        <path
          data-fill="paper"
          d="M6.1 17.78V8.49C6.1 5.58 6.86 4.74 9.61 4.74H14.39C17.14 4.74 17.9 5.58 17.9 8.49V17.78"
        />
        <path d="M9.97 8.55H14.03" />
      </g>
      <path data-part="sign" opacity="0" d="M10.66 12.07H13.34" />
      <path
        data-part="pocket"
        data-fill="surface"
        d="M2.23 11.2L9.64 15.4C11.36 16.38 12.64 16.38 14.36 15.4L21.77 11.2V15.32C21.77 19.24 19.97 20.61 16.04 20.61H7.96C4.03 20.61 2.23 19.24 2.23 15.32Z"
      />
    </AnimatedIcon>
  );
}
