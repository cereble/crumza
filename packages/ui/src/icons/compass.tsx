import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Compass. */
export function CompassIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="compass">
      <path
        data-fill="solid"
        d="M12 2.42C17.8 2.42 21.58 6.2 21.58 12S17.8 21.58 12 21.58 2.42 17.8 2.42 12 6.2 2.42 12 2.42Z"
      />
      <path data-part="dial" data-fill="cutout" d="M12 3.58V3.84M20.42 12H20.16M12 20.42V20.16M3.58 12H3.84" />
      <path
        data-part="pointer"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M16.299 7.701C16.653 8.054 16.632 8.443 16.306 9.292L14.609 13.52C14.143 14.68 13.782 15.012 12.467 15.338L9.504 16.023C8.196 16.327 7.673 15.804 7.977 14.496L8.662 11.533C8.988 10.218 9.32 9.857 10.48 9.391L14.708 7.694C15.557 7.368 15.946 7.347 16.299 7.701ZM12 10.58A1.42 1.42 0 1 0 12 13.42A1.42 1.42 0 1 0 12 10.58Z"
      />
    </AnimatedIcon>
  );
}
