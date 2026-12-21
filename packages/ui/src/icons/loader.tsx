import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Loader. */
export function LoaderIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="loader">
      <path data-part="wake" data-fill="ink" d="M16.5735 4.3884A8.88 8.88 0 0 1 13.6183 20.7313" />
      <path data-part="dash" data-fill="ink" d="M6.7805 19.1841A8.88 8.88 0 0 1 4.3097 16.44" />
      <path
        data-part="bead"
        data-fill="bead"
        d="M5.7209 4.8209C6.4049 4.8209 6.6209 5.0369 6.6209 5.7209S6.4049 6.6209 5.7209 6.6209S4.8209 6.4049 4.8209 5.7209S5.0369 4.8209 5.7209 4.8209Z"
      />
    </AnimatedIcon>
  );
}
