import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User lock. */
export function UserLockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-lock">
      <path
        data-part="portrait"
        data-fill="solid"
        d="M7.05 3.25C9.25 3.25 10.51 4.49 10.51 6.77S9.2 10.44 7.05 10.44S3.59 9.05 3.59 6.77S4.85 3.25 7.05 3.25Z"
      />
      <path
        data-part="bust"
        data-fill="solid"
        d="M6.82 14.24C9.8 14.24 11.55 15.91 11.55 18.32C11.55 20.2 10.9 20.66 8.84 20.66H4.8C2.74 20.66 2.09 20.2 2.09 18.32C2.09 15.91 3.84 14.24 6.82 14.24Z"
      />
      <path data-part="bow" d="M16.37 13.91V11.72C16.37 10.1 17.15 9.43 18.66 9.43S20.95 10.1 20.95 11.72V13.91" />
      <path
        data-part="case"
        data-fill="solid"
        d="M17.56 13.91H19.76C21.66 13.91 22.22 14.43 22.22 16.68V18.18C22.22 20.43 21.66 20.95 19.76 20.95H17.56C15.66 20.95 15.1 20.43 15.1 18.18V16.68C15.1 14.43 15.66 13.91 17.56 13.91Z"
      />
      <path
        data-part="slot"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M18.66 15.96C19.381 15.96 19.72 16.299 19.72 17.02V17.84C19.72 18.561 19.381 18.9 18.66 18.9S17.6 18.561 17.6 17.84V17.02C17.6 16.299 17.939 15.96 18.66 15.96Z"
      />
    </AnimatedIcon>
  );
}
