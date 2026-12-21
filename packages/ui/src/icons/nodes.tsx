import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Nodes. */
export function NodesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="nodes">
      <path
        data-part="wire"
        d="M6.72 4.8H15.67C18.35 4.8 19.47 5.78 19.47 8.4C19.47 11.09 18.35 12 15.67 12H8.33C5.65 12 4.53 12.91 4.53 15.6C4.53 18.22 5.65 19.2 8.33 19.2H17.28"
      />
      <path
        data-part="source"
        data-fill="surface"
        d="M5.41 2.33c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
      <path
        data-part="relay"
        data-fill="surface"
        d="M12 9.53c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
      <path
        data-part="target"
        data-fill="surface"
        d="M18.59 16.73c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
    </AnimatedIcon>
  );
}
