import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align horizontal center. */
export function AlignHorizontalCenterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-horizontal-center">
      <path data-part="link" data-fill="ink" strokeLinecap="butt" d="M12 9.88V14.12" />
      <g data-part="upper">
        <path data-fill="ink" d="M12 2.62V4.8" />
        <path
          data-fill="solid"
          d="M6.66 4.8H17.34C19.2 4.8 19.76 5.36 19.76 7.22V7.46C19.76 9.32 19.2 9.88 17.34 9.88H6.66C4.8 9.88 4.24 9.32 4.24 7.46V7.22C4.24 5.36 4.8 4.8 6.66 4.8Z"
        />
      </g>
      <g data-part="lower">
        <path data-fill="ink" d="M12 19.2V21.38" />
        <path
          data-fill="solid"
          d="M9.28 14.12H14.72C16.58 14.12 17.14 14.68 17.14 16.54V16.78C17.14 18.64 16.58 19.2 14.72 19.2H9.28C7.42 19.2 6.86 18.64 6.86 16.78V16.54C6.86 14.68 7.42 14.12 9.28 14.12Z"
        />
      </g>
    </AnimatedIcon>
  );
}
