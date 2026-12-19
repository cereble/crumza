import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message question. */
export function MessageQuestionIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-question">
      <path
        data-part="balloon"
        data-fill="solid"
        d="M12 2.9C4.98 2.9 2.48 5 2.48 10.99 2.48 14.03 3.14 16 5.32 17.43 6.29 18.07 5.7 19.14 5.48 20.24 5.31 21.07 5.82 21.5 6.67 21.25 9.25 20.48 9.93 19.09 12.5 19.09 19.1 19.09 21.52 16.87 21.52 10.99 21.52 5 19.02 2.9 12 2.9Z"
      />
      <g data-part="question">
        <path
          data-fill="cutout"
          d="M9.45 8.48C9.74 7.36 10.71 6.68 12.08 6.68 13.61 6.68 14.65 7.36 14.65 8.4 14.65 10 12.14 9.66 12 11.23"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="15.13" r="1.35" />
      </g>
    </AnimatedIcon>
  );
}
