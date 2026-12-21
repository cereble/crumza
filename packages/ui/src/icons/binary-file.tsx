import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binary file. */
export function BinaryFileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-file">
      <g data-part="sheet">
        <path
          data-fill="solid"
          d="M3.65 8.51C3.65 4.22 4.9 2.78 9.19 2.78H14.1C15.31 2.78 15.83 3.07 16.7 3.94L19.19 6.43C20.06 7.30 20.35 7.82 20.35 9.03V15.49C20.35 19.94 19.1 21.22 14.81 21.22H9.19C4.9 21.22 3.65 19.94 3.65 15.49Z"
        />
        <path data-fill="cutout" d="M13.75 3.76V4.83C13.75 7.36 14.51 8.06 17.04 8.06H19.29" />
        <path data-part="one" data-fill="cutout" d="M7.67 12.91l.91-.9q.67-.58.67.25V17.31" />
        <path
          data-part="zero"
          data-fill="cutout"
          d="M15 11.6C16.488 11.6 16.86 12.288 16.86 13.46V15.54C16.86 16.712 16.488 17.4 15 17.4S13.14 16.712 13.14 15.54V13.46C13.14 12.288 13.512 11.6 15 11.6Z"
        />
      </g>
    </AnimatedIcon>
  );
}
