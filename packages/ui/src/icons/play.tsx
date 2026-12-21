import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Play. */
export function PlayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play">
      <circle data-fill="solid" cx="12" cy="12" r="9.25" />
      <path
        data-part="cue"
        data-fill="hole"
        d="M9.6 9.18C9.6 8 10.08 7.72 11.1 8.31L15.84 11.05C16.93 11.68 16.93 12.32 15.84 12.95L11.1 15.69C10.08 16.28 9.6 16 9.6 14.82Z"
      />
      <path data-part="back" data-fill="cutout" opacity="0" d="M9.6 8.35V15.65" />
      <path data-part="front" data-fill="cutout" opacity="0" d="M14.4 8.35V15.65" />
    </AnimatedIcon>
  );
}
