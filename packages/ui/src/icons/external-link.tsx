import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** External link. */
export function ExternalLinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link">
      <path
        data-part="frame"
        data-fill="ink"
        d="M8.15 4.72C4.64 4.9 3.21 6.48 3.21 10.75V14.7C3.21 19.22 4.78 20.79 9.3 20.79H13.25C17.52 20.79 19.1 19.36 19.28 15.85"
      />
      <path
        data-part="pointer"
        data-fill="ink"
        d="M10.71 13.29L19.86 4.14M15.32 3.54H18.19C19.9 3.54 20.46 4.1 20.46 5.81V8.68"
      />
    </AnimatedIcon>
  );
}
