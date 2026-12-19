import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Exclamation. */
export function ExclamationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="exclamation">
      <path
        data-part="frame"
        data-fill="solid"
        d="M12 2.64C19 2.64 21.36 5 21.36 12S19 21.36 12 21.36S2.64 19 2.64 12S5 2.64 12 2.64Z"
      />
      <g data-part="mark">
        <path data-fill="cutout" d="M12 7.22V12.22" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="16.65" r="1.21" />
      </g>
      <g data-part="echo" opacity="0">
        <path data-fill="cutout" d="M12 7.22V12.22" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="16.65" r="1.21" />
      </g>
    </AnimatedIcon>
  );
}
