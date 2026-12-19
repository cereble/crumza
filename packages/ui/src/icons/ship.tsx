import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ship. */
export function ShipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship">
      <g data-part="hull">
        <path
          data-fill="solid"
          d="M9.75 6.64V4.88C9.75 3.63 10.19 3.19 11.44 3.19H12.56C13.81 3.19 14.25 3.63 14.25 4.88V6.64"
        />
        <path d="M6.16 11.46V9.71C6.16 7.42 7.04 6.64 9.35 6.64H14.65C16.96 6.64 17.84 7.42 17.84 9.71V11.46" />
        <path
          data-fill="solid"
          d="M3.74 14.12C2.98 12.83 3.37 12.32 4.89 11.85L10.27 10.19Q12 9.63 13.73 10.19L19.11 11.85C20.63 12.32 21.02 12.83 20.26 14.12L18.99 16.24C18.34 17.37 17.81 17.62 16.42 17.33Q12 16.42 7.58 17.33C6.19 17.62 5.66 17.37 5.01 16.24Z"
        />
        <path d="M12 9.91V16.88" />
        <rect data-fill="hole" stroke="none" x="11.15" y="10.98" width="1.7" height="4.98" rx=".85" />
      </g>
      <path data-part="swell" d="M3.26 21.02C6.35 22.34 8.82 20.46 12 20.46S17.65 22.34 20.74 21.02" />
    </AnimatedIcon>
  );
}

/** Sailing. */
export function ShipIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship-2">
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

/** Boat. */
export function ShipIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship-3">
      <g data-part="boat">
        <path d="M9.57 5.86 7.64 2.63M7.29 5.86Q5.88 5.86 4.8 6.14" />
        <path d="M5.56 11.605 7.29 5.86H10.14C12.29 5.86 13.48 6.373 15.02 7.91L17.24 10.126M10.14 5.86Q10.42 8.67 11.5 11.177" />
        <path
          data-fill="solid"
          d="M4.16 11.62C10.6 11.62 15.41 10.69 19.6 9.51C20.96 9.13 21.29 9.61 20.73 10.89C18.9 15.05 16.22 17.03 11.57 17.03H7.58C5.27 17.03 4.66 16.62 3.9 14.83L3.24 13.33C2.7 12.1 2.86 11.62 4.16 11.62Z"
        />
        <path data-fill="cutout" d="M7.23 14.27h.61M10.98 14.04q1.47-.1 2.75-.33" />
      </g>
      <g data-part="wake">
        <path d="M3.1 21.21C4.8 21.21 5.61 20.07 7.55 20.07C9.28 20.07 9.92 21.21 11.18 21.21" />
      </g>
      <g data-part="crest">
        <path d="M14.62 20.62C17.08 19.3 18.08 21.21 20.87 21.21" />
      </g>
    </AnimatedIcon>
  );
}
