import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Signature. */
export function SignatureIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="signature">
      <path
        data-part="ink"
        data-fill="ink"
        pathLength="1"
        d="M2.91 14.59C13.53 9.39 14.38 3.31 10.21 3.61C5.13 3.99 4.79 21.98 12.87 12.95L15.42 10.06C14.28 14.06 14.65 16.32 21.09 12.26"
      />
      <path data-part="dot" data-fill="ink" d="M17.29 5.41L16.94 6.07" />
      <path data-part="sweep" data-fill="ink" pathLength="1" d="M3.04 20.58Q11.67 18.66 20.96 18.77" />
    </AnimatedIcon>
  );
}
