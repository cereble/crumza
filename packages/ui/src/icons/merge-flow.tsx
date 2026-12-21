import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Merge flow. */
export function MergeFlowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="merge-flow">
      <g data-part="joint">
        <g data-part="upper">
          <path d="M11.72 12V9.77C11.72 6.76 11.03 5.92 8.6 5.92" />
          <path
            data-fill="solid"
            d="M5.62 2.94C7.91 2.94 8.6 3.63 8.6 5.92C8.6 8.21 7.91 8.9 5.62 8.9C3.33 8.9 2.64 8.21 2.64 5.92C2.64 3.63 3.33 2.94 5.62 2.94Z"
          />
          <circle
            data-part="first"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="5.62"
            cy="5.92"
            r="1.04"
          />
        </g>
        <g data-part="lower">
          <path d="M11.72 12V14.23C11.72 17.24 11.03 18.08 8.6 18.08" />
          <path
            data-fill="solid"
            d="M5.62 15.1C7.91 15.1 8.6 15.79 8.6 18.08C8.6 20.37 7.91 21.06 5.62 21.06C3.33 21.06 2.64 20.37 2.64 18.08C2.64 15.79 3.33 15.1 5.62 15.1Z"
          />
          <circle
            data-part="second"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="5.62"
            cy="18.08"
            r="1.04"
          />
        </g>
        <g data-part="output">
          <path d="M11.72 12H14.85" />
          <circle data-fill="solid" cx="18.32" cy="12" r="3.47" />
          <path
            data-part="merged"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            d="M18.32 10.32C18.66 10.32 20 11.66 20 12C20 12.34 18.66 13.68 18.32 13.68C17.98 13.68 16.64 12.34 16.64 12C16.64 11.66 17.98 10.32 18.32 10.32Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
