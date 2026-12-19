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

/** Play square. */
export function PlayIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-2">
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

/** Play pause. */
export function PlayIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-3">
      <path
        data-part="play"
        data-fill="solid"
        d="M2.74 8.44C2.74 5.91 4.01 5.6 6.07 6.97L11.04 10.15C12.92 11.4 12.92 12.6 11.04 13.85L6.07 17.03C4.01 18.4 2.74 18.09 2.74 15.56Z"
      />
      <path data-part="upper" data-fill="ink" d="M16.45 6.8V17.2" />
      <path data-part="lower" data-fill="ink" d="M20.88 6.8V17.2" />
    </AnimatedIcon>
  );
}
