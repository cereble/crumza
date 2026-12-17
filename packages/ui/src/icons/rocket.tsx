import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rocket, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RocketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rocket">
      <g data-part="flame">
        <path data-fill="solid" d="M10.5 18c0 2 .7 3 1.5 4 .8-1 1.5-2 1.5-4" />
      </g>
      <g data-part="smoke">
        <circle data-fill="solid" cx="9" cy="21.5" r="1.1" />
        <circle data-fill="solid" cx="15" cy="21.5" r="1.1" />
      </g>
      <g data-part="rocket">
        <path data-fill="solid" d="M12 2.5c3 2.2 4.5 5.6 4.5 9.5v4h-9v-4c0-3.9 1.5-7.3 4.5-9.5z" />
        <circle data-fill="hole" cx="12" cy="9.5" r="1.6" />
        <path data-fill="solid" d="M7.5 13l-2.5 2.5v3l2.5-1.5M16.5 13l2.5 2.5v3l-2.5-1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Rocket 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RocketIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rocket-2">
      <g data-part="puff">
        <circle data-fill="solid" cx="5.4" cy="19.4" r="1.2" />
        <circle data-fill="solid" cx="3.2" cy="16.4" r="0.9" />
        <circle data-fill="solid" cx="8.4" cy="21.2" r="0.9" />
      </g>
      <path data-part="trail" pathLength="1" d="M13.3 10.7a6 6 0 1 0-8.48-8.48 6 6 0 1 0 8.48 8.48" />
      <g data-part="loop">
        <g data-part="ship">
          <g data-part="flame">
            <path data-fill="solid" d="M8 13.17Q5.52 18.48 10.83 16" />
          </g>
          <path
            data-fill="solid"
            d="M10.83 7.52L6.23 7.87L4.11 9.99L8 10.35M16.48 13.17L16.13 17.77L14.01 19.89L13.65 16"
          />
          <path
            data-fill="solid"
            d="M19.66 4.34C19.95 8.58 18.11 11.55 15.77 13.88L13.65 16L8 10.35L10.12 8.23C12.45 5.89 15.42 4.05 19.66 4.34z"
          />
          <circle data-fill="hole" cx="15.07" cy="8.93" r="1.7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
