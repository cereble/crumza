import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Text bubble. */
export function TextBubbleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="text-bubble">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M2.9 9.85C2.9 5.03 4.38 3.55 9.2 3.55H14.8C19.62 3.55 21.1 5.03 21.1 9.85V11.38C21.1 16.2 19.62 17.68 14.8 17.68H11.63C10.16 17.68 9.34 17.9 8.08 18.63L5.93 19.88C3.84 21.1 2.9 20.54 2.9 18.12Z"
        />
        <g data-part="line">
          <path data-fill="cutout" pathLength="1" d="M16.2 8.48H7.8" />
        </g>
        <g data-part="wink">
          <path data-fill="cutout" pathLength="1" d="M7.8 12.77H13.4" />
        </g>
        <g data-part="smile" opacity="0">
          <path data-fill="cutout" d="M8.91 12.48C9.57 13.61 10.52 14.06 12 14.06S14.43 13.61 15.09 12.48" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
