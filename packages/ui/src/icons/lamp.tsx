import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lamp. */
export function LampIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lamp">
      <path
        data-part="beam"
        data-fill="always"
        opacity="0"
        stroke="none"
        d="M8.6 10.45H15.4L21.04 15.91C21.96 16.8 21.7 17.56 20.3 17.91C16.6 18.835 7.4 18.835 3.7 17.91C2.3 17.56 2.04 16.8 2.96 15.91Z"
      />
      <path data-fill="ink" d="M12 11.4V20.9M7.6 20.9H16.4" />
      <g data-part="pull">
        <path d="M17 9.26V15.7" />
        <circle data-fill="always" stroke="none" cx="17" cy="15.7" r="1.39" />
      </g>
      <path
        data-part="shade"
        data-fill="surface"
        d="M6.69 11.4C4.01 11.4 3.55 10.68 4.49 8.19L5.48 5.57C6.25 3.53 7.25 3 9.7 3H14.3C16.75 3 17.75 3.53 18.52 5.57L19.51 8.19C20.45 10.68 19.99 11.4 17.31 11.4Z"
      />
    </AnimatedIcon>
  );
}
