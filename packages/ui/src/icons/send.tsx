import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Send. */
export function SendIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send">
      <g data-part="plane">
        <path
          data-fill="solid"
          d="M5.1 7.46L16.97 3.88C19.7 3.06 20.94 4.3 20.12 7.03L16.54 18.9C15.77 21.46 14.34 21.54 13.27 19.1L11.25 14.5Q10.72 13.28 9.5 12.75L4.9 10.73C2.46 9.66 2.54 8.23 5.1 7.46Z"
        />
        <path data-fill="cutout" d="M10.59 13.41L16 8" />
        <path data-fill="hole" stroke="none" d="M8.54 14.26L10.08 12.72L11.28 13.92L9.74 15.46Z" />
      </g>
      <g data-part="check" opacity="0">
        <path data-part="tail" d="M3.19 18.54L5.32 20.67" />
        <path data-part="receipt" d="M5.32 20.67L9.18 16.81" />
      </g>
    </AnimatedIcon>
  );
}
