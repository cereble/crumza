import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Radio. */
export function RadioIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="radio">
      <path data-fill="ink" d="M4.5 8.3L11.7 5.6" />
      <path
        data-fill="solid"
        d="M7.05 7.95H16.95C20.45 7.95 21.65 9.15 21.65 12.65V16.05C21.65 19.55 20.45 20.75 16.95 20.75H7.05C3.55 20.75 2.35 19.55 2.35 16.05V12.65C2.35 9.15 3.55 7.95 7.05 7.95Z"
      />
      <circle data-fill="hole" cx="8.58" cy="14.35" r="2.95" />
      <path data-fill="cutout" d="M14.88 12.45H18.12" />
      <path data-part="extension" d="M5.5 7.925L14.3 4.625" />
      <path data-part="dial" d="M7.2 12.97L8.58 14.35" />
      <circle data-part="marker" data-fill="hole" fill="currentColor" stroke="none" cx="14.88" cy="16.25" r="1.23" />
    </AnimatedIcon>
  );
}
