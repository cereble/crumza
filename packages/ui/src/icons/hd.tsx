import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** HD. */
export function HdIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hd">
      <path
        data-part="panel"
        data-fill="solid"
        d="M7 4.85H17C20.5 4.85 21.65 6 21.65 9.5V14.5C21.65 18 20.5 19.15 17 19.15H7C3.5 19.15 2.35 18 2.35 14.5V9.5C2.35 6 3.5 4.85 7 4.85Z"
      />
      <path data-part="letter-h" data-fill="cutout" d="M6.48 8.84V15.16M6.48 12H10.14M10.14 8.84V15.16" />
      <path
        data-part="letter-d"
        data-fill="cutout"
        d="M13.62 8.84H14.43C17 8.84 17.97 9.92 17.97 12S17 15.16 14.43 15.16H13.62Z"
      />
      <path data-part="underline" opacity="0" d="M7.85 21.59H16.15" />
    </AnimatedIcon>
  );
}
