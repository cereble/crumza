import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Funnel x. */
export function FunnelXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="funnel-x">
      <path
        data-part="funnel"
        data-fill="solid"
        d="M5.6 4.46H17.88C19.94 4.46 20.8 4.85 20.8 5.91C20.8 7.47 17.27 10 14.47 12.1C13.13 13.11 12.77 13.85 12.77 15.23V17.44C12.77 18.4 12.52 18.8 11.64 19.23L9.99 20.01C8.85 20.55 8.37 20.21 8.37 19.02V15.23C8.37 13.84 8.06 13.15 7.12 12.13C5.11 9.96 2.53 7.53 2.53 5.91C2.53 4.85 3.48 4.46 5.6 4.46Z"
      />
      <g data-part="cross">
        <path data-part="down" data-fill="ink" d="M16.62 15.62L20.98 19.98" />
        <path data-part="up" data-fill="ink" d="M16.62 19.98L20.98 15.62" />
      </g>
      <path data-part="rise" data-fill="cutout" opacity="0" d="M10.7 11.92v.18" />
      <circle
        data-part="left"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="7.43"
        cy="2.1"
        r="1.1"
      />
      <circle
        data-part="middle"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="11.66"
        cy="1.63"
        r="1.13"
      />
      <circle
        data-part="right"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="15.89"
        cy="2.1"
        r="1.1"
      />
    </AnimatedIcon>
  );
}
