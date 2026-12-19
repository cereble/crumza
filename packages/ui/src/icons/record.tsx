import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Record. */
export function RecordIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="record">
      <path data-part="rim" data-fill="solid" d="M12 2.992A9.008 9.008 0 1 1 12 21.008A9.008 9.008 0 1 1 12 2.992Z" />
      <path
        data-part="button"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 7.24A4.76 4.76 0 1 1 12 16.76A4.76 4.76 0 1 1 12 7.24Z"
      />
      <path
        opacity="0"
        data-part="stop"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M11.08 9.18H12.92C14.36 9.18 14.82 9.64 14.82 11.08V12.92C14.82 14.36 14.36 14.82 12.92 14.82H11.08C9.64 14.82 9.18 14.36 9.18 12.92V11.08C9.18 9.64 9.64 9.18 11.08 9.18Z"
      />
    </AnimatedIcon>
  );
}
