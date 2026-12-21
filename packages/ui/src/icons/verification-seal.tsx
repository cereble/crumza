import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Verification seal. */
export function VerificationSealIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="verification-seal">
      <path
        data-part="seal"
        data-fill="solid"
        d="M12 2C13.36 2 14.2 3.14 15.46 3.66C16.71 4.18 18.11 3.97 19.07 4.93C20.03 5.89 19.82 7.29 20.34 8.54C20.86 9.8 22 10.64 22 12C22 13.36 20.86 14.2 20.34 15.46C19.82 16.71 20.03 18.11 19.07 19.07C18.11 20.03 16.71 19.82 15.46 20.34C14.2 20.86 13.36 22 12 22C10.64 22 9.8 20.86 8.54 20.34C7.29 19.82 5.89 20.03 4.93 19.07C3.97 18.11 4.18 16.71 3.66 15.46C3.14 14.2 2 13.36 2 12C2 10.64 3.14 9.8 3.66 8.54C4.18 7.29 3.97 5.89 4.93 4.93C5.89 3.97 7.29 4.18 8.54 3.66C9.8 3.14 10.64 2 12 2Z"
      />
      <path
        data-part="emblem"
        data-fill="hole"
        d="M12 5.92C13.12 5.92 13.86 7.1 15.52 7.61C17.02 8.07 17.53 8.55 17.53 10.4C17.53 13.83 16.58 15.66 13.24 17.73Q12 18.5 10.76 17.73C7.42 15.66 6.47 13.83 6.47 10.4C6.47 8.55 6.98 8.07 8.48 7.61C10.14 7.1 10.88 5.92 12 5.92Z"
      />
      <path data-part="short-arm" d="M11.35 13.35L9.75 11.75" />
      <path data-part="long-arm" d="M11.35 13.35L14.12 10.58" />
    </AnimatedIcon>
  );
}
