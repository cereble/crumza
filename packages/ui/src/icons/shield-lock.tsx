import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield lock. */
export function ShieldLockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-lock">
      <path
        data-part="crest"
        data-fill="solid"
        d="M12 3C13.48 3 14.62 4.28 17.03 4.83C19.32 5.35 19.82 6.12 19.82 8.65V10.55C19.82 15.83 16.61 18.96 13.28 20.54C12.73 20.8 12.38 20.96 12 20.96C11.62 20.96 11.27 20.8 10.72 20.54C7.39 18.96 4.18 15.83 4.18 10.55V8.65C4.18 6.12 4.68 5.35 6.97 4.83C9.38 4.28 10.52 3 12 3Z"
      />
      <path
        data-part="shackle"
        data-fill="cutout"
        d="M9.81 10.94V9.45C9.81 7.67 10.51 7 12 7S14.19 7.67 14.19 9.45V10.94"
      />
      <path
        data-part="case"
        data-fill="hole"
        d="M10.79 11.14H13.21C14.73 11.14 15.2 11.66 15.2 13.09C15.2 14.63 14.67 15.11 13.21 15.11H10.79C9.33 15.11 8.8 14.63 8.8 13.09C8.8 11.66 9.27 11.14 10.79 11.14Z"
      />
    </AnimatedIcon>
  );
}
