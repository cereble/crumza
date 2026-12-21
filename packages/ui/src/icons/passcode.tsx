import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Passcode. */
export function PasscodeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="passcode">
      <path
        data-part="field"
        data-fill="solid"
        d="M8.97 5.09H15.03C19.76 5.09 22.04 7.14 22.04 12C22.04 16.86 19.76 18.91 15.03 18.91H8.97C4.24 18.91 1.96 16.86 1.96 12C1.96 7.14 4.24 5.09 8.97 5.09Z"
      />
      <path
        data-part="tick"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M8.736 10.215L10.36 11.71Q10.91 12.21 11.48 11.74L15.151 8.684L17.109 11.036L11.839 15.426L10.86 14.25L9.824 15.375L6.664 12.465Z"
      />
      <circle data-part="first" data-fill="hole" fill="currentColor" stroke="none" cx="6.09" cy="12" r="1.53" />
      <circle data-part="middle" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="1.53" />
      <circle data-part="last" data-fill="hole" fill="currentColor" stroke="none" cx="17.91" cy="12" r="1.53" />
    </AnimatedIcon>
  );
}
