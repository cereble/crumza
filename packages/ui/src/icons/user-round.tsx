import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User round. */
export function UserRoundIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round">
      <path data-part="head" data-fill="solid" d="M12 2.29A4.62 4.62 0 1 1 12 11.53A4.62 4.62 0 1 1 12 2.29Z" />
      <path
        data-part="shoulders"
        data-fill="solid"
        d="M12 14.97C16.73 14.97 19.82 16.72 19.82 19.12C19.82 20.88 18.31 21.18 12 21.18C5.69 21.18 4.18 20.88 4.18 19.12C4.18 16.72 7.27 14.97 12 14.97Z"
      />
      <path
        data-part="eyes"
        opacity="0"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        d="M10.37 5.59C11.03 5.59 11.28 6.06 11.28 7.05C11.28 8.04 11.03 8.5 10.37 8.5C9.7 8.5 9.45 8.04 9.45 7.05C9.45 6.06 9.7 5.59 10.37 5.59ZM13.63 5.59C14.3 5.59 14.55 6.06 14.55 7.05C14.55 8.04 14.3 8.5 13.63 8.5C12.97 8.5 12.72 8.04 12.72 7.05C12.72 6.06 12.97 5.59 13.63 5.59Z"
      />
    </AnimatedIcon>
  );
}
