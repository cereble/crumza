import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Command. */
export function CommandIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="command">
      <g data-part="west">
        <g data-part="nw">
          <path
            data-fill="ink"
            d="M12.36 8.43H5.75C3.985 8.43 2.88 7.515 2.88 5.75C2.88 3.985 3.985 2.88 5.75 2.88C7.515 2.88 8.43 3.985 8.43 5.75V12.36"
          />
        </g>
        <g data-part="sw">
          <path
            data-fill="ink"
            d="M12.36 15.57H5.75C3.985 15.57 2.88 16.485 2.88 18.25C2.88 20.015 3.985 21.12 5.75 21.12C7.515 21.12 8.43 20.015 8.43 18.25V11.64"
          />
        </g>
      </g>
      <g data-part="east">
        <g data-part="ne">
          <path
            data-fill="ink"
            d="M11.64 8.43H18.25C20.015 8.43 21.12 7.515 21.12 5.75C21.12 3.985 20.015 2.88 18.25 2.88C16.485 2.88 15.57 3.985 15.57 5.75V12.36"
          />
        </g>
        <g data-part="se">
          <path
            data-fill="ink"
            d="M11.64 15.57H18.25C20.015 15.57 21.12 16.485 21.12 18.25C21.12 20.015 20.015 21.12 18.25 21.12C16.485 21.12 15.57 20.015 15.57 18.25V11.64"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
