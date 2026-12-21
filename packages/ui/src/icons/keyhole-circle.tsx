import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Keyhole circle. */
export function KeyholeCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="keyhole-circle">
      <g data-part="plate">
        <path
          data-fill="solid"
          d="M12 2.56C17.72 2.56 21.44 6.28 21.44 12S17.72 21.44 12 21.44S2.56 17.72 2.56 12S6.28 2.56 12 2.56Z"
        />
        <g data-part="keyhole">
          <path
            data-fill="hole"
            d="M9.98 11.98C9.24 11.41 8.88 10.67 8.88 9.68C8.88 7.85 10.12 6.61 12 6.61S15.12 7.85 15.12 9.68C15.12 10.67 14.76 11.41 14.02 11.98C13.47 12.4 13.31 12.94 13.56 13.69L14.05 15.16C14.61 16.84 14.22 17.41 12.66 17.41H11.34C9.78 17.41 9.39 16.84 9.95 15.16L10.44 13.69C10.69 12.94 10.53 12.4 9.98 11.98Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
