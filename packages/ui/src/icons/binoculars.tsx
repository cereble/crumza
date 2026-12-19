import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binoculars. */
export function BinocularsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binoculars">
      <path data-part="focus" data-fill="ink" d="M10.53 9.5H13.47" />
      <g data-part="body">
        <path
          data-fill="solid"
          d="M3.163 14.77L5.27 6.5C5.56 5.36 6.26 4.99 7.91 4.99C9.73 4.99 10.35 5.54 10.35 7.16V15.67A3.65 3.65 0 0 0 3.163 14.77ZM20.837 14.77L18.73 6.5C18.44 5.36 17.74 4.99 16.09 4.99C14.27 4.99 13.65 5.54 13.65 7.16V15.67A3.65 3.65 0 0 1 20.837 14.77Z"
        />
        <path d="M10.35 15.67A3.65 3.65 0 1 1 3.163 14.77M13.65 15.67A3.65 3.65 0 1 0 20.837 14.77" />
      </g>
    </AnimatedIcon>
  );
}
