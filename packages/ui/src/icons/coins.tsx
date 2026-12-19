import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Coins. */
export function CoinsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coins">
      <path
        data-part="stack"
        data-fill="ink"
        d="M3.1 11.09c.25 1.96 2.52 2.81 6.65 2.81H14M3.1 16.24c.25 1.96 2.52 2.81 6.65 2.81H14"
      />
      <g data-part="coin">
        <path data-fill="paper" stroke="none" d="M16 9.05a7.45 7.45 0 0 0-2.55 14.45L16 16.5Z" />
        <circle data-fill="surface" cx="16" cy="16.5" r="5.1" />
        <path data-fill="cutout" d="M14.68 15.7l1.68-1.15v3.9" />
      </g>
      <path
        data-part="top"
        data-fill="solid"
        d="M3 5.86c0-1.95 2.26-2.8 6.75-2.8s6.75.85 6.75 2.8-2.26 2.8-6.75 2.8S3 7.81 3 5.86Z"
      />
    </AnimatedIcon>
  );
}
