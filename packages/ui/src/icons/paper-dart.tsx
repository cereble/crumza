import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paper dart. */
export function PaperDartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paper-dart">
      <g data-part="dart">
        <path
          data-fill="solid"
          d="M7.25 4.47L18.25 9.77C21.33 11.25 21.33 12.75 18.25 14.23L7.25 19.53C4.32 20.94 3.04 19.59 4.63 16.8L6.66 13.23Q7.36 12 6.66 10.77L4.63 7.2C3.04 4.41 4.32 3.06 7.25 4.47Z"
        />
        <path data-fill="cutout" d="M7.04 12H14.95" />
        <path data-fill="hole" stroke="none" d="M5.46 11.15H7.26V12.85H5.46Z" />
      </g>
      <path data-part="slipstream" opacity="0" d="M2.68 15.82Q4.67 15.82 6.25 14.41" />
      <path data-part="wake" opacity="0" d="M3.36 20.02Q4.38 19.71 5.35 18.65" />
    </AnimatedIcon>
  );
}
