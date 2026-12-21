import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Idea. */
export function IdeaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="idea">
      <g data-part="bulb">
        <path
          data-fill="solid"
          d="M12 6.98C15.06 6.98 17.03 8.93 17.03 11.7C17.03 14.53 15.16 15.08 14.66 17.09C14.47 17.85 14.05 18.05 13.14 18.05H10.86C9.95 18.05 9.53 17.85 9.34 17.09C8.84 15.08 6.97 14.53 6.97 11.7C6.97 8.93 8.94 6.98 12 6.98Z"
        />
        <path d="M10.12 21.08Q12 21.81 13.88 21.08" />
      </g>
      <g data-part="arc">
        <path data-fill="cutout" d="M10.46 11.99C10.46 10.97 11.1 10.38 12.1 10.39" />
      </g>
      <g data-part="left">
        <path d="M4.05 12.68L2.25 12.90" />
      </g>
      <g data-part="upper-left">
        <path d="M6.05 6.34L4.70 5.13" />
      </g>
      <g data-part="top">
        <path d="M12 3.69L12 1.88" />
      </g>
      <g data-part="upper-right">
        <path d="M17.95 6.34L19.30 5.13" />
      </g>
      <g data-part="right">
        <path d="M19.95 12.68L21.75 12.90" />
      </g>
    </AnimatedIcon>
  );
}
