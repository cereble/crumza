import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User search. */
export function UserSearchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-search">
      <path
        data-part="portrait"
        data-fill="solid"
        d="M7 3C9.35 3 10.45 4.15 10.45 6.5C10.45 9 9.15 10.6 7 10.6S3.55 9 3.55 6.5C3.55 4.15 4.65 3 7 3Z"
      />
      <path
        data-fill="solid"
        d="M7 14.35C10.1 14.35 11.85 16.25 11.85 18.95C11.85 20.45 11.15 21 9.5 21H4.5C2.85 21 2.15 20.45 2.15 18.95C2.15 16.25 3.9 14.35 7 14.35Z"
      />
      <path
        data-part="glass"
        data-fill="ink"
        d="M18 12.25C19.9 12.25 21.05 13.4 21.05 15.3S19.9 18.35 18 18.35 14.95 17.2 14.95 15.3 16.1 12.25 18 12.25ZM19.8 18.05L21.5 20.65"
      />
    </AnimatedIcon>
  );
}
