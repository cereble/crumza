import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User shield. */
export function UserShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-shield">
      <path
        data-part="face"
        data-fill="solid"
        d="M6.71 2.95C9.1 2.95 10.29 4.19 10.29 6.49C10.29 8.99 9 10.56 6.71 10.56C4.42 10.56 3.13 8.99 3.13 6.49C3.13 4.19 4.32 2.95 6.71 2.95Z"
      />
      <path
        data-part="bust"
        data-fill="solid"
        d="M6.48 14.32C9.33 14.32 10.93 15.96 10.93 18.64C10.93 20.47 10.31 21.02 8.4 21.02H4.56C2.65 21.02 2.03 20.47 2.03 18.64C2.03 15.96 3.63 14.32 6.48 14.32Z"
      />
      <path
        data-part="guard"
        data-fill="solid"
        d="M17.9 11.46C18.57 11.46 19.42 12.19 20.98 12.51C21.75 12.67 22.08 12.98 22.08 13.86C22.08 17.51 21.07 19.4 18.72 20.82Q17.9 21.32 17.08 20.82C14.73 19.4 13.72 17.51 13.72 13.86C13.72 12.98 14.05 12.67 14.82 12.51C16.38 12.19 17.23 11.46 17.9 11.46Z"
      />
      <path
        data-part="approval"
        opacity="0"
        data-fill="cutout"
        d="M16.32 15.75L17.26 16.84Q17.45 17.07 17.64 16.82L19.47 14.8"
      />
    </AnimatedIcon>
  );
}
