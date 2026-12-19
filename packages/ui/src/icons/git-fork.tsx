import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Git fork. */
export function GitForkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="git-fork">
      <g data-part="fork">
        <path data-fill="ink" d="M9.45 11.92H14.55" />
        <g data-part="left">
          <path data-fill="ink" d="M9.45 11.92c-2.72 0-3.64-1.06-3.64-3.28" />
          <path
            data-fill="solid"
            d="M5.81 3.2c1.83 0 2.68.85 2.68 2.68s-.85 2.68-2.68 2.68-2.68-.85-2.68-2.68 .85-2.68 2.68-2.68Z"
          />
        </g>
        <g data-part="right">
          <path data-fill="ink" d="M14.55 11.92c2.72 0 3.64-1.06 3.64-3.28" />
          <path
            data-fill="solid"
            d="M18.19 3.2c1.83 0 2.68.85 2.68 2.68s-.85 2.68-2.68 2.68-2.68-.85-2.68-2.68 .85-2.68 2.68-2.68Z"
          />
        </g>
      </g>
      <g data-part="stem">
        <path data-fill="ink" d="M12 12.25V15.64" />
      </g>
      <g data-part="base">
        <path
          data-fill="solid"
          d="M12 15.96c1.76 0 2.57.81 2.57 2.57s-.81 2.57-2.57 2.57-2.57-.81-2.57-2.57 .81-2.57 2.57-2.57Z"
        />
      </g>
    </AnimatedIcon>
  );
}
