import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** SIM card. */
export function SimCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sim-card">
      <path
        data-part="second"
        data-fill="solid"
        opacity="0"
        d="M4.75 11.4C4.75 9.8 5 9 6.16 7.84L9.45 4.55C10.61 3.39 11.41 3.14 13.01 3.14H14.6C18.1 3.14 19.25 4.29 19.25 7.79V16.21C19.25 19.71 18.1 20.86 14.6 20.86H9.4C5.9 20.86 4.75 19.71 4.75 16.21Z"
      />
      <g data-part="first">
        <path
          data-fill="surface"
          d="M4.75 11.4C4.75 9.8 5 9 6.16 7.84L9.45 4.55C10.61 3.39 11.41 3.14 13.01 3.14H14.6C18.1 3.14 19.25 4.29 19.25 7.79V16.21C19.25 19.71 18.1 20.86 14.6 20.86H9.4C5.9 20.86 4.75 19.71 4.75 16.21Z"
        />
        <path
          data-fill="cutout"
          d="M7.81 11.8C7.81 9.9 8.44 9.25 10.34 9.25H13.66C15.56 9.25 16.19 9.9 16.19 11.8V15C16.19 16.9 15.56 17.55 13.66 17.55H10.34C8.44 17.55 7.81 16.9 7.81 15Z"
        />
        <path data-fill="cutout" d="M11.72 9.25V17.55M11.72 13.4H16.19" />
      </g>
    </AnimatedIcon>
  );
}
