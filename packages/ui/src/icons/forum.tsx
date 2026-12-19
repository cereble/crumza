import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Forum. */
export function ForumIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="forum">
      <path
        data-part="answer"
        data-fill="solid"
        d="M8.55 15.18C8.55 11.93 10.06 10.88 14.8 10.88C19.54 10.88 21.05 11.93 21.05 15.18C21.05 17.09 20.57 18.14 19.36 18.84L19.53 20.5C19.61 21.32 19.18 21.59 18.41 21.18L15.62 19.68H14.8C10.06 19.68 8.55 18.65 8.55 15.18Z"
      />
      <path data-part="reply" data-fill="cutout" opacity="0" d="M13.89 15.98H17.33" />
      <g data-part="thread">
        <path
          data-fill="paper"
          stroke="none"
          d="M3.1 13.43C3.1 8.16 4.43 5.02 10.8 5.02C15.32 5.02 18.02 5.59 18.02 7.41C18.02 12.6 15.25 14.52 9.2 14.52H9.02L6.81 15.72C4.6 16.91 3.1 15.7 3.1 13.43Z"
        />
        <path
          data-fill="surface"
          d="M15.45 7.41C15.45 4.16 13.94 3.11 9.2 3.11C4.46 3.11 2.95 4.16 2.95 7.41C2.95 9.32 3.43 10.37 4.64 11.07L4.47 12.73C4.39 13.55 4.82 13.82 5.59 13.41L8.38 11.91H9.2C13.94 11.91 15.45 10.88 15.45 7.41Z"
        />
        <path data-fill="cutout" d="M6.98 7.51H11.42" />
      </g>
    </AnimatedIcon>
  );
}
