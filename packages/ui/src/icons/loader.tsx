import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Loader, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LoaderIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="loader">
      <g data-part="ring">
        <path d="M12 3a9 9 0 1 0 9 9" />
      </g>
      <g data-part="chaser">
        <circle cx="21" cy="12" r="0.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Loader 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LoaderIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="loader-3">
      <path data-part="outer" pathLength="1" d="M12 3a9 9 0 1 1-9 9" />
      <path data-part="inner" pathLength="1" d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5" />
      <g data-part="core">
        <circle data-fill="solid" cx="12" cy="12" r="1" />
      </g>
    </AnimatedIcon>
  );
}
