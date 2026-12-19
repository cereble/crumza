import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Skip back. */
export function SkipBackIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="skip-back">
      <path
        data-part="cue"
        data-fill="solid"
        d="M19.65 8.58C19.65 4.61 18.866 4.27 15.618 6.12C6.546 11.25 6.546 12.75 15.618 17.88C18.866 19.73 19.65 19.39 19.65 15.42Z"
      />
      <path data-part="bar" data-fill="ink" d="M4.5 5.3V18.7" />
    </AnimatedIcon>
  );
}
