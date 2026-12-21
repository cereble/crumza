import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arithmetic. */
export function ArithmeticIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arithmetic">
      <path
        data-part="tile"
        data-fill="solid"
        d="M8.4 2.75H15.6C19.815 2.75 21.25 4.185 21.25 8.4V15.6C21.25 19.815 19.815 21.25 15.6 21.25H8.4C4.185 21.25 2.75 19.815 2.75 15.6V8.4C2.75 4.185 4.185 2.75 8.4 2.75Z"
      />
      <path data-part="plus" data-fill="cutout" d="M5.88 8.15h4.24M8 6.03v4.24" />
      <path data-part="times" data-fill="cutout" d="M6.501 14.351l2.998 2.998M6.501 17.349l2.998 -2.998" />
      <path data-part="bars" data-fill="cutout" d="M13.88 8.15h4.24M13.88 17.5h4.24" />
      <path data-part="slider" data-fill="cutout" d="M13.88 14.2h4.24" />
    </AnimatedIcon>
  );
}
