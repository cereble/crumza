import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mail check. */
export function MailCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mail-check">
      <g data-part="letter">
        <path
          data-fill="solid"
          stroke="none"
          d="M9.57 17.61H7.72C3.91 17.61 2.6 16.3 2.6 12.49V9.31C2.6 5.5 3.91 4.19 7.72 4.19H16.28C20.09 4.19 21.4 5.5 21.4 9.31V10.83V11.68C15.96 11.68 12.22 13.53 10.35 17.95Z"
        />
        <path d="M9.57 17.61H7.72C3.91 17.61 2.6 16.3 2.6 12.49V9.31C2.6 5.5 3.91 4.19 7.72 4.19H16.28C20.09 4.19 21.4 5.5 21.4 9.31V10.83" />
        <path data-fill="cutout" d="M6.35 7.98L9.72 10.3C11.36 11.43 12.64 11.43 14.28 10.3L17.65 7.98" />
      </g>
      <path
        data-part="tick"
        data-fill="ink"
        d="M13.68 18.32L15.57 20.23C16.29 20.95 16.68 20.94 17.37 20.2L21.13 16.11"
      />
    </AnimatedIcon>
  );
}
