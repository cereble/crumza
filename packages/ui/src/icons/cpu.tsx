import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** CPU. */
export function CpuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu">
      <path data-part="west" data-fill="ink" d="M2.52 9.05H3.9M2.52 14.95H3.9" />
      <path data-part="north" data-fill="ink" d="M9.05 2.52V3.9M14.95 2.52V3.9" />
      <path data-part="east" data-fill="ink" d="M21.48 9.05H20.1M21.48 14.95H20.1" />
      <path data-part="south" data-fill="ink" d="M9.05 21.48V20.1M14.95 21.48V20.1" />
      <path
        data-part="housing"
        data-fill="solid"
        d="M8.75 5H15.25C18.044 5 19 5.956 19 8.75V15.25C19 18.044 18.044 19 15.25 19H8.75C5.956 19 5 18.044 5 15.25V8.75C5 5.956 5.956 5 8.75 5Z"
      />
      <path
        data-part="die"
        data-fill="hole"
        d="M11.2 9.55h1.6q1.65 0 1.65 1.65v1.6q0 1.65-1.65 1.65h-1.6q-1.65 0-1.65-1.65v-1.6q0-1.65 1.65-1.65Z"
      />
    </AnimatedIcon>
  );
}
