import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tennis ball. */
export function TennisBallIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tennis-ball">
      <path data-part="ball" data-fill="solid" d="M3.75 12a8.25 8.25 0 1 0 16.5 0a8.25 8.25 0 1 0-16.5 0Z" />
      <path
        data-part="seam"
        data-fill="cutout"
        d="M4.92 13.1A9.4 9.4 0 0 0 13.1 4.92M19.08 10.9A9.4 9.4 0 0 0 10.9 19.08"
      />
      <path data-part="court" opacity="0" d="M7.4 22.25l10-.8" />
    </AnimatedIcon>
  );
}
