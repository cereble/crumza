import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hierarchy. */
export function HierarchyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hierarchy">
      <g data-part="branch">
        <path
          data-fill="ink"
          d="M12 9.22V12M6.55 15V14.48C6.55 12.66 7.21 12 9.03 12H14.97C16.79 12 17.45 12.66 17.45 14.48V15"
        />
        <g data-part="root">
          <path
            data-fill="solid"
            d="M12 2.34C14.95 2.34 15.7 3.11 15.7 5.34S14.95 8.34 12 8.34S8.3 7.57 8.3 5.34S9.05 2.34 12 2.34Z"
          />
          <path data-fill="cutout" d="M11.35 5.34H12.65" />
        </g>
        <g data-part="left">
          <path
            data-fill="solid"
            d="M6.55 15.36c2.02 0 2.8.78 2.8 2.8s-.78 2.8-2.8 2.8-2.8-.78-2.8-2.8.78-2.8 2.8-2.8Z"
          />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            d="M17.45 15.36c2.02 0 2.8.78 2.8 2.8s-.78 2.8-2.8 2.8-2.8-.78-2.8-2.8.78-2.8 2.8-2.8Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
