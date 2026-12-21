import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Frown. */
export function FrownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown">
      <path
        data-part="head"
        data-fill="solid"
        d="M12 2.72C18.6 2.72 21.28 5.4 21.28 12S18.6 21.28 12 21.28S2.72 18.6 2.72 12S5.4 2.72 12 2.72Z"
      />
      <path data-part="left" data-fill="cutout" d="M8.48 8.64V10.36" />
      <path data-part="right" data-fill="cutout" d="M15.52 8.64V10.36" />
      <path data-part="start" data-fill="cutout" d="M13.022 13.645A3.95 3.95 0 0 0 8.804 15.138" />
      <path data-part="end" data-fill="cutout" d="M10.978 13.645A3.95 3.95 0 0 1 15.196 15.138" />
    </AnimatedIcon>
  );
}
