import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bookmark. */
export function BookmarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark">
      <path
        data-part="ribbon"
        data-fill="solid"
        d="M10.6 3.02H13.4C17.93 3.02 19.21 4.26 19.21 8.81V18.46C19.21 21.16 18.4 21.5 16.12 20.06L13.82 18.61C12.39 17.71 11.61 17.71 10.18 18.61L7.88 20.06C5.6 21.5 4.79 21.16 4.79 18.46V8.81C4.79 4.26 6.07 3.02 10.6 3.02Z"
      />
      <path data-part="arrow" opacity="0" data-fill="cutout" d="M9.42 10.22L11.1 11.9Q12 12.8 12.9 11.9L14.58 10.22" />
      <path data-part="shaft" opacity="0" data-fill="cutout" d="M12 11.84V6.46" />
    </AnimatedIcon>
  );
}
