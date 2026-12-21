import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plus. */
export function PlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus">
      <g data-part="operator">
        <path data-part="core" opacity="0" data-fill="ink" d="M7.6 12H16.4M12 7.6V16.4" />
        <path data-part="left" data-fill="ink" d="M12 12H4" />
        <path data-part="right" data-fill="ink" d="M12 12H20" />
        <path data-part="upper" data-fill="ink" d="M12 12V4" />
        <path data-part="lower" data-fill="ink" d="M12 12V20" />
      </g>
      <g data-part="one" opacity="0">
        <path data-fill="ink" d="M14.81 8.15C15.84 7.51 16.66 6.84 17.43 6.12C17.98 5.6 18.36 5.77 18.36 6.53V18.1" />
        <path data-fill="ink" d="M15.68 18.1H21.04" />
      </g>
    </AnimatedIcon>
  );
}
