import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Reply all. */
export function ReplyAllIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="reply-all">
      <path
        data-part="reply"
        data-fill="solid"
        d="M14.2 7.9C14.2 8.4 14.41 8.57 14.94 8.62C19.15 9.01 20.84 11.79 21.1 17.49C21.15 18.55 20.72 18.74 20.02 17.91C18.49 16.07 17.03 14.85 14.94 14.51C14.41 14.42 14.2 14.58 14.2 15.1V16.95C14.2 18.64 13.53 18.86 12.4 17.62L8.94 13.51C7.47 11.83 7.47 11.17 8.94 9.49L12.4 5.38C13.53 4.14 14.2 4.36 14.2 6.05Z"
      />
      <path data-part="lead" data-fill="ink" d="M7.52 5.42 4.16 9.49C2.69 11.17 2.69 11.83 4.16 13.51L7.52 17.58" />
    </AnimatedIcon>
  );
}
