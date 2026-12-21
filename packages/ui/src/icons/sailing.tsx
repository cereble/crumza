import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sailing. */
export function SailingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sailing">
      <g data-part="wave" opacity="0">
        <path d="M3.55 21.68c3.58 0 5.19-1.44 7.65-1.44 2.99 0 4.7 1.56 6.76 1.56q1.27 0 2.38-.5" />
      </g>
      <g data-part="boat">
        <path d="M11.86 2.65V16.82" />
        <g data-part="mainsail">
          <path data-fill="solid" d="M11.74 2.66C8.14 3.92 5.24 7.05 3.87 12.14q-.44 1.68 1.31 1.49 2.89-.3 6.46.18" />
        </g>
        <g data-part="jib">
          <path
            data-fill="solid"
            d="M14.95 4.67c3.55 1.72 5.22 4.49 5.86 7.1.24.98-.12 1.42-1.26 1.37q-2.32-.1-4.6.31Z"
          />
        </g>
        <path
          data-fill="solid"
          d="M2.52 17h9.54c4.87 0 7.02-.41 9.48-.97-1.3 3.62-4.18 5.14-8.18 5.14H9.03q-5.45 0-6.51-4.17Z"
        />
      </g>
    </AnimatedIcon>
  );
}
