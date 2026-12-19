import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Language. */
export function LanguageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="language">
      <g data-part="character" data-fill="ink">
        <path d="M2.76 5.81Q7.24 5.59 11.8 5.81M6.65 2.9Q7.25 3.86 7.36 5.68" />
        <path d="M10.13 5.84C9.9 9.35 7.98 12.78 2.94 15M4.56 9.04C5.84 11.65 8.17 13.5 10.47 14.8" />
      </g>
      <path
        data-part="capital"
        data-fill="ink"
        d="M13.6 20.98L16.07 11.98C16.37 10.9 16.72 10.5 17.43 10.5S18.49 10.9 18.79 11.98L21.26 20.98M14.52 17.68H20.34"
      />
    </AnimatedIcon>
  );
}
