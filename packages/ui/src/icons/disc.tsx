import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Disc. */
export function DiscIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="disc">
      <g data-part="platter">
        <circle data-fill="solid" cx="12" cy="12" r="8.84" />
        <circle data-fill="hole" cx="12" cy="12" r="1.91" />
        <g data-part="grooves">
          <path data-part="track" data-fill="cutout" d="M6.32 11.20A5.74 5.74 0 0 1 11.80 6.26" />
          <path data-part="echo" data-fill="cutout" d="M17.07 14.69A5.74 5.74 0 0 1 12.60 17.71" />
        </g>
      </g>
      <g data-part="arm" opacity="0">
        <path
          data-fill="paper"
          stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M18.36 4.07V10.82Q18.36 11.28 18.065 11.585L16.545 13.105A1.28 1.28 0 0 0 18.355 14.915L19.875 13.395Q20.92 12.35 20.92 10.82V4.07A1.28 1.28 0 0 0 18.36 4.07Z"
        />
        <path d="M19.64 4.07V10.82Q19.64 11.82 18.97 12.49L17.45 14.01" />
        <circle data-fill="always" cx="19.64" cy="4.07" r=".89" />
        <path data-fill="always" d="M17.24 13.8L18.35 12.69L18.77 13.11L17.66 14.22Z" />
      </g>
    </AnimatedIcon>
  );
}
