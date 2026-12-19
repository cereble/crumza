import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Radar. */
export function RadarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="radar">
      <path
        data-fill="solid"
        d="M12 2.15C19.4 2.15 21.85 4.6 21.85 12S19.4 21.85 12 21.85 2.15 19.4 2.15 12 4.6 2.15 12 2.15Z"
      />
      <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="1.5" />
      <path data-part="scan" data-fill="cutout" d="M16.3 12A4.3 4.3 0 1 1 12 7.7M12 12L16.8 7.2" />
      <circle
        data-part="first"
        opacity="0"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        cx="17.36"
        cy="17.36"
        r="1.27"
      />
      <circle
        data-part="second"
        opacity="0"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        cx="6.64"
        cy="6.64"
        r="1.27"
      />
    </AnimatedIcon>
  );
}
