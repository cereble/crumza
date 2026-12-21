import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stack. */
export function StackIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stack">
      <g data-part="peak">
        <path
          data-fill="solid"
          d="M10.9 2.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M5.4 13.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M16.4 13.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
    </AnimatedIcon>
  );
}
