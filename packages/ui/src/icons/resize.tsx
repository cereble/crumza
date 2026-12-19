import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Resize. */
export function ResizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="resize">
      <path data-part="link" data-fill="ink" strokeLinecap="butt" d="M7.16 16.84L16.84 7.16" />
      <path
        data-part="top-handle"
        data-fill="solid"
        d="M16.12 5.66 C16.12 3.97 16.65 3.44 18.34 3.44S20.56 3.97 20.56 5.66S20.03 7.88 18.34 7.88S16.12 7.35 16.12 5.66Z"
      />
      <path
        data-part="bottom-handle"
        data-fill="solid"
        d="M3.44 18.34 C3.44 16.65 3.97 16.12 5.66 16.12S7.88 16.65 7.88 18.34S7.35 20.56 5.66 20.56S3.44 20.03 3.44 18.34Z"
      />
      <path data-part="top-guide" data-fill="ink" d="M4.24 9.82V7.52C4.24 5.03 5.03 4.24 7.52 4.24H9.82" />
      <path data-part="bottom-guide" data-fill="ink" d="M19.76 14.18V16.48C19.76 18.97 18.97 19.76 16.48 19.76H14.18" />
    </AnimatedIcon>
  );
}
