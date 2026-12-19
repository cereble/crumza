import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scooter. */
export function ScooterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scooter">
      <g data-part="ride">
        <path
          data-fill="ink"
          d="M8.99 18.68H10.57C11.95 18.68 12.47 18.27 13 17.01L16.46 9.3M18 16.18L16.38 8.53C15.72 5.42 15.32 4.69 12.36 4.69H10.3"
        />
        <circle data-fill="solid" cx="6.44" cy="18.68" r="2.55" />
        <circle data-fill="solid" cx="18.52" cy="18.68" r="2.55" />
        <circle data-fill="hole" stroke="none" cx="6.44" cy="18.68" r="1.12" />
        <circle data-fill="hole" stroke="none" cx="18.52" cy="18.68" r="1.12" />
      </g>
    </AnimatedIcon>
  );
}
