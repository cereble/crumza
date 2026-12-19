import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message text. */
export function MessageTextIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-text">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M12 2.9C4.98 2.9 2.48 5 2.48 10.99 2.48 14.03 3.14 16 5.32 17.43 6.29 18.07 5.7 19.14 5.48 20.24 5.31 21.07 5.82 21.5 6.67 21.25 9.25 20.48 9.93 19.09 12.5 19.09 19.1 19.09 21.52 16.87 21.52 10.99 21.52 5 19.02 2.9 12 2.9Z"
        />
        <g data-part="first-line">
          <path data-fill="cutout" d="M7.35 8.85h9.3" />
        </g>
        <g data-part="second-line">
          <path data-fill="cutout" d="M7.35 13.15h6" />
        </g>
        <g data-part="word" opacity="0">
          <path data-fill="cutout" d="M7.35 13.15h3.25" />
        </g>
        <g data-part="caret" opacity="0">
          <path data-fill="cutout" d="M16.45 11.95v2.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
