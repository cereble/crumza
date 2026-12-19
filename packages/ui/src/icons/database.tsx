import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Database. */
export function DatabaseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="database">
      <path
        data-part="base"
        data-fill="solid"
        d="M4.65 14.95C7.45 16.93 16.55 16.93 19.35 14.95V18.3C19.35 21.8 4.65 21.8 4.65 18.3Z"
      />
      <g data-part="tray">
        <path data-fill="solid" d="M4.65 5.66C4.65 2.2 19.35 2.2 19.35 5.66V10.15C19.35 13.08 4.65 13.08 4.65 10.15Z" />
        <path d="M4.65 5.66C4.65 6.23 5.25 6.85 6.15 7.25M19.35 5.66C19.35 6.23 18.75 6.85 17.85 7.25" />
        <path data-fill="cutout" d="M6.15 7.25C9.39 8.69 14.61 8.69 17.85 7.25" />
      </g>
    </AnimatedIcon>
  );
}
