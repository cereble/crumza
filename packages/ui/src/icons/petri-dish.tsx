import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Petri dish. */
export function PetriDishIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="petri-dish">
      <circle data-fill="solid" cx="12" cy="12" r="9.48" />
      <path
        data-part="membrane"
        data-fill="hole"
        d="M7.82 8.25L9.36 7.09C11.74 5.3 14.4 8.84 12.02 10.63L10.48 11.79C8.1 13.58 5.44 10.04 7.82 8.25Z"
      />
      <path
        data-part="crescent"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12.4898 15.7685A3.3 3.3 0 0 0 14.77 12.63A1.32 1.32 0 0 1 17.41 12.63A5.94 5.94 0 0 1 13.3056 18.2793A1.32 1.32 0 0 1 12.4898 15.7685Z"
      />
      <circle data-part="bud" data-fill="hole" fill="currentColor" stroke="none" cx="16.09" cy="12.63" r="1.29" />
      <circle data-part="grain" data-fill="hole" fill="currentColor" stroke="none" cx="7.36" cy="15.84" r="1.3" />
    </AnimatedIcon>
  );
}
