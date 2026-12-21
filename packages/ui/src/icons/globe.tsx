import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Globe. */
export function GlobeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe">
      <circle data-part="far" data-fill="always" cx="12" cy="12" r="0.82" />
      <g data-part="world">
        <path
          data-fill="surface"
          d="M12 3.34C17 3.34 20.66 7 20.66 12C20.66 17 17 20.66 12 20.66C7 20.66 3.34 17 3.34 12C3.34 7 7 3.34 12 3.34Z"
        />
        <path
          data-fill="cutout"
          d="M12 3.34C7.05 5.29 7.05 18.71 12 20.66C16.95 18.71 16.95 5.29 12 3.34ZM3.34 12H20.66"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M2.72 9.65Q2.52 11.15 3.91 11.15H4.57V12.85H3.91Q2.52 12.85 2.72 14.35Q1.6 12 2.72 9.65ZM21.28 9.65Q21.48 11.15 20.09 11.15H19.43V12.85H20.09Q21.48 12.85 21.28 14.35Q22.4 12 21.28 9.65ZM9.1 1.93V2.8Q11.55 2.41 9.84 4.02L10.55 4.92Q12 3.75 13.45 4.92L14.16 4.02Q12.45 2.41 14.9 2.8V1.93ZM9.1 22.07V21.2Q11.55 21.59 9.84 19.98L10.55 19.08Q12 20.25 13.45 19.08L14.16 19.98Q12.45 21.59 14.9 21.2V22.07Z"
        />
      </g>
      <g data-part="near" opacity="0">
        <circle data-fill="paper" stroke="none" cx="12" cy="12" r="2.99" />
        <circle data-fill="always" cx="12" cy="12" r="0.82" />
      </g>
    </AnimatedIcon>
  );
}
