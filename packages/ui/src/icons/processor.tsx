import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Processor. */
export function ProcessorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="processor">
      <g data-part="package">
        <path
          data-fill="ink"
          d="M6.7 3.8V6.55M12 3.8V6.55M17.3 3.8V6.55M6.7 17.45V20.2M12 17.45V20.2M17.3 17.45V20.2"
        />
        <path
          data-fill="solid"
          d="M6.25 6.9H17.75C20.25 6.9 21 7.85 21 10.35V13.65C21 16.15 20.25 17.1 17.75 17.1H6.25C4 17.1 3 16.22 3 14.55C3 13.79 3.4 13.73 3.95 13.44Q4.85 12.97 4.85 12T3.95 10.56C3.4 10.27 3 10.21 3 9.45C3 7.78 4 6.9 6.25 6.9Z"
        />
      </g>
      <path data-part="bar" data-fill="cutout" d="M8.4 12h3.7" />
      <path
        data-part="bit"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M15.525 12a1.225 1.225 0 1 0 2.45 0a1.225 1.225 0 1 0-2.45 0Z"
      />
    </AnimatedIcon>
  );
}
