import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Blocks. */
export function BlocksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks">
      <path
        data-part="beam"
        data-fill="solid"
        d="M6.52 14.3H17.48C19.96 14.3 20.75 15.02 20.75 17.34S19.96 20.38 17.48 20.38H6.52C4.04 20.38 3.25 19.66 3.25 17.34S4.04 14.3 6.52 14.3Z"
      />
      <path
        data-part="first"
        data-fill="solid"
        d="M6.4 3.74h.8c2.36 0 3.15 .79 3.15 3.15v.8c0 2.36-.79 3.15-3.15 3.15h-.8c-2.36 0-3.15-.79-3.15-3.15v-.8c0-2.36.79-3.15 3.15-3.15Z"
      />
      <path
        data-part="second"
        data-fill="solid"
        d="M16.8 3.74h.8c2.36 0 3.15 .79 3.15 3.15v.8c0 2.36-.79 3.15-3.15 3.15h-.8c-2.36 0-3.15-.79-3.15-3.15v-.8c0-2.36.79-3.15 3.15-3.15Z"
      />
    </AnimatedIcon>
  );
}
