import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Warning. */
export function WarningIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="warning">
      <g data-part="sign">
        <path
          data-fill="solid"
          d="M8.54 5.98C9.63 4 10.45 3.24 12 3.24C13.55 3.24 14.37 4 15.46 5.98L20.24 14.68C22.45 18.7 21.28 20.57 16.98 20.57H7.02C2.72 20.57 1.55 18.7 3.76 14.68Z"
        />
        <g data-part="clapper">
          <path data-fill="cutout" d="M12 8.55V12.32" />
          <circle data-fill="hole" cx="12" cy="16.3" r="1.25" fill="currentColor" stroke="none" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
