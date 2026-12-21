import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Play square. */
export function PlaySquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-square">
      <path
        data-fill="solid"
        d="M9.6 2.75H14.4C19.5 2.75 21.25 4.5 21.25 9.6V14.4C21.25 19.5 19.5 21.25 14.4 21.25H9.6C4.5 21.25 2.75 19.5 2.75 14.4V9.6C2.75 4.5 4.5 2.75 9.6 2.75Z"
      />
      <path
        data-part="cue"
        data-fill="hole"
        d="M9.6 9.18C9.6 8 10.08 7.72 11.1 8.31L15.84 11.05C16.93 11.68 16.93 12.32 15.84 12.95L11.1 15.69C10.08 16.28 9.6 16 9.6 14.82Z"
      />
      <path data-part="rail" data-fill="cutout" opacity="0" d="M7.7 17.38H16.3" />
      <path data-part="head" data-fill="cutout" opacity="0" d="M7.7 17.38H11.3" />
    </AnimatedIcon>
  );
}
