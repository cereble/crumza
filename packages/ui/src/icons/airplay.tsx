import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** AirPlay. */
export function AirplayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="airplay">
      <g data-part="display">
        <path
          data-fill="solid"
          stroke="none"
          d="M5.03 14.88C3.38 14.88 2.68 13.88 2.68 11.68V8.25C2.68 5.03 3.79 3.92 7.01 3.92H16.99C20.21 3.92 21.32 5.03 21.32 8.25V11.68C21.32 13.88 20.62 14.88 18.97 14.88L18.284 15.383L13.175 8.413C12.455 7.431 11.545 7.431 10.825 8.413L5.716 15.383Z"
        />
        <path d="M5.03 14.88C3.38 14.88 2.68 13.88 2.68 11.68V8.25C2.68 5.03 3.79 3.92 7.01 3.92H16.99C20.21 3.92 21.32 5.03 21.32 8.25V11.68C21.32 13.88 20.62 14.88 18.97 14.88" />
      </g>
      <path
        data-part="source"
        data-fill="solid"
        d="M10.93 14.37Q12 12.91 13.07 14.37L16.75 19.39C17.31 20.154 17.1 20.58 16.12 20.58H7.88C6.9 20.58 6.69 20.154 7.25 19.39Z"
      />
    </AnimatedIcon>
  );
}
