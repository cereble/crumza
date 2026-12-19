import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Skip forward. */
export function SkipForwardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="skip-forward">
      <path
        data-part="cue"
        data-fill="solid"
        d="M4.35 8.58C4.35 4.61 5.134 4.27 8.382 6.12C17.454 11.25 17.454 12.75 8.382 17.88C5.134 19.73 4.35 19.39 4.35 15.42Z"
      />
      <path data-part="bar" data-fill="ink" d="M19.5 5.3V18.7" />
    </AnimatedIcon>
  );
}
