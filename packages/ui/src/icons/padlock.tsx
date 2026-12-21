import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Padlock. */
export function PadlockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="padlock">
      <g data-part="shackle">
        <path data-fill="ink" d="M8.32 7.89V6.68C8.32 4.06 9.54 2.68 12 2.68S15.68 4.06 15.68 6.68V7.89" />
        <g data-part="lock">
          <path
            data-fill="solid"
            d="M12 7.55C17.15 7.55 19.42 9.65 19.42 14.54S17.15 21.53 12 21.53S4.58 19.43 4.58 14.54S6.85 7.55 12 7.55Z"
          />
          <g data-part="keyhole">
            <path
              data-fill="hole"
              d="M10.8 14.48A1.84 1.84 0 1 1 13.2 14.48L13.78 16.72Q14 17.54 13.1 17.54H10.9Q10 17.54 10.22 16.72Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
