import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Target. */
export function TargetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target">
      <path
        data-part="ring"
        data-fill="solid"
        d="M12 2.62c5.741 0 9.38 3.639 9.38 9.38s-3.639 9.38 -9.38 9.38 -9.38 -3.639 -9.38 -9.38 3.639 -9.38 9.38 -9.38Z"
      />
      <path
        data-part="inner"
        data-fill="cutout"
        d="M12 6.36c3.452 0 5.64 2.188 5.64 5.64s-2.188 5.64 -5.64 5.64 -5.64 -2.188 -5.64 -5.64 2.188 -5.64 5.64 -5.64Z"
      />
      <path
        data-part="centre"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 10.22c1.107 0 1.78 0.673 1.78 1.78s-0.673 1.78 -1.78 1.78 -1.78 -0.673 -1.78 -1.78 0.673 -1.78 1.78 -1.78Z"
      />
      <path data-part="short" data-fill="cutout" strokeLinecap="butt" transform="scale(0 1)" d="M12 12H14.263" />
      <path data-part="long" data-fill="cutout" strokeLinecap="butt" transform="scale(0 1)" d="M12 12H16.322" />
      <circle data-part="left" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="0.85" />
      <circle data-part="right" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="0.85" />
    </AnimatedIcon>
  );
}
