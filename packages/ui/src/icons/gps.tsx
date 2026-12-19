import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** GPS. */
export function GpsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gps">
      <g data-part="tracker">
        <g data-part="dial">
          <g data-part="north">
            <path data-fill="ink" d="M12 2.36V3.76" />
          </g>
          <g transform="rotate(90 12 12)">
            <g data-part="east">
              <path data-fill="ink" d="M12 2.36V3.76" />
            </g>
          </g>
          <g transform="rotate(180 12 12)">
            <g data-part="south">
              <path data-fill="ink" d="M12 2.36V3.76" />
            </g>
          </g>
          <g transform="rotate(270 12 12)">
            <g data-part="west">
              <path data-fill="ink" d="M12 2.36V3.76" />
            </g>
          </g>
          <path
            data-fill="ink"
            d="M12 4.47C16.7 4.47 19.53 7.3 19.53 12S16.7 19.53 12 19.53S4.47 16.7 4.47 12S7.3 4.47 12 4.47Z"
          />
          <g data-part="position">
            <circle data-fill="solid" cx="12" cy="12" r="1.9" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
