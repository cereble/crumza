import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sailboat. */
export function SailboatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sailboat">
      <g data-part="boat">
        <path d="M11.15 10.3V13.75" />
        <path data-fill="solid" d="M3.4 10.3C5.01 7.28 7.9 4.5 11.15 2.84V10.3Z" />
        <path data-fill="solid" d="M14.65 4.38C17.36 5.54 19.54 7.77 20.55 10.3H14.65Z" />
        <path data-fill="solid" d="M3 13.75H21C19.1 16.6 17.11 17.6 13.6 17.6H9.4C5.58 17.6 4.08 16.82 3 13.75Z" />
      </g>
      <path data-part="swell" d="M4.25 21.08C7.33 23.35 9.1 21 12 21C14.9 21 16.67 23.35 19.75 21.08" />
    </AnimatedIcon>
  );
}
