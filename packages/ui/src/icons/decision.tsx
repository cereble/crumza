import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Decision. */
export function DecisionIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="decision">
      <g data-part="decision">
        <path
          data-fill="solid"
          d="M6.2 8.18C6.94 8.18 7.52 8.79 8.52 9.79C9.5 10.77 10.02 11.29 10.02 12C10.02 12.71 9.5 13.23 8.52 14.21C7.52 15.21 6.94 15.82 6.2 15.82C5.46 15.82 4.88 15.21 3.88 14.21C2.9 13.23 2.38 12.71 2.38 12C2.38 11.29 2.9 10.77 3.88 9.79C4.88 8.79 5.46 8.18 6.2 8.18Z"
        />
        <g data-part="upper">
          <path d="M6.2 8.18C6.2 6.32 7.11 5.62 9.18 5.62H15.04" />
          <circle data-fill="solid" cx="18.12" cy="5.62" r="3.08" />
          <circle
            data-part="choice"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="18.12"
            cy="5.62"
            r="1.09"
          />
        </g>
        <g data-part="lower">
          <path d="M6.2 15.82C6.2 17.68 7.11 18.38 9.18 18.38H15.04" />
          <path
            data-fill="solid"
            d="M18.12 15.3C20.46 15.3 21.2 16.04 21.2 18.38C21.2 20.72 20.46 21.46 18.12 21.46C15.78 21.46 15.04 20.72 15.04 18.38C15.04 16.04 15.78 15.3 18.12 15.3Z"
          />
          <path
            data-part="preview"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            d="M18.12 17.32C18.98 17.32 19.18 17.52 19.18 18.38C19.18 19.24 18.98 19.44 18.12 19.44C17.26 19.44 17.06 19.24 17.06 18.38C17.06 17.52 17.26 17.32 18.12 17.32Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
