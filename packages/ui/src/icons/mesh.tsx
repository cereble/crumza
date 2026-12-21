import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mesh. */
export function MeshIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mesh">
      <g data-part="rim">
        <path d="M16.589 17.565L9.123 18.615M6.435 16.589L5.385 9.123M7.411 6.435L14.877 5.385M17.565 7.411L18.615 14.877" />
        <circle data-fill="solid" cx="18.946" cy="17.234" r="2.38" />
        <circle data-fill="solid" cx="6.766" cy="18.946" r="2.38" />
        <circle data-fill="solid" cx="5.054" cy="6.766" r="2.38" />
        <circle data-fill="solid" cx="17.234" cy="5.054" r="2.38" />
        <circle data-fill="always" stroke="none" cx="12" cy="12" r="1.82" />
      </g>
      <path data-part="east" d="M13.549 13.168L17.045 15.802" />
      <path data-part="west" d="M10.451 10.832L6.955 8.198" />
    </AnimatedIcon>
  );
}
