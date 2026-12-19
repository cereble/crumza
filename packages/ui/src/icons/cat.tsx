import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cat. */
export function CatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cat">
      <g data-part="face">
        <path
          data-fill="solid"
          d="M3.05 13.6C3.05 11.4 3.77 10.5 3.77 8.47C3.77 6.32 3.54 3.54 5 3.54C6.35 3.54 9.01 6.13 9.93 5.98C11.2 5.77 12.8 5.77 14.07 5.98C14.99 6.13 17.65 3.54 19 3.54C20.46 3.54 20.23 6.32 20.23 8.47C20.23 10.5 20.95 11.4 20.95 13.6C20.95 17.98 17.75 20.7 12 20.7S3.05 17.98 3.05 13.6Z"
        />
      </g>
      <g data-part="left">
        <path data-fill="cutout" d="M8.15 10.46Q7.67 11.46 8.15 12.46" />
      </g>
      <g data-part="right">
        <path data-fill="cutout" d="M15.85 10.46Q16.33 11.46 15.85 12.46" />
      </g>
      <g data-part="smile">
        <path data-fill="cutout" d="M9.71 15.14C10.1 16.36 11.35 16.32 12 15.31C12.65 16.32 13.9 16.36 14.29 15.14" />
      </g>
      <g data-part="yawn" opacity="0">
        <path
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 12.68C13.88 12.68 14.73 13.45 14.73 14.94C14.73 16.81 13.5 18.62 12 18.62S9.27 16.81 9.27 14.94C9.27 13.45 10.12 12.68 12 12.68Z"
        />
      </g>
    </AnimatedIcon>
  );
}
