import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message square plus 3. */
export function MessageSquarePlusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-square-plus-3">
      <path
        data-part="bubble"
        data-fill="solid"
        d="M9 3H15C19.8 3 21 4.2 21 9V10.5Q21 12 19.5 12H16.25C13.25 12 12.25 13 12.25 16V17Q12.25 18.5 10.75 18.5H10Q9 18.5 8.1 19.1L5.3 21Q3 22.5 3 19.8V9C3 4.2 4.2 3 9 3Z"
      />
      <path data-part="first" data-fill="cutout" d="M6.75 8.25H16.5" />
      <path data-part="last" data-fill="cutout" d="M6.75 13.25H8.75" />
      <path data-part="insert" data-fill="cutout" opacity="0" d="M6.75 11H10.5" />
      <path data-part="add" data-fill="ink" d="M15.85 18.5H21.15M18.5 15.85V21.15" />
    </AnimatedIcon>
  );
}
