import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Quartered shield. */
export function QuarteredShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="quartered-shield">
      <g data-part="crest">
        <path
          data-part="keyhole"
          opacity="0"
          fill="currentColor"
          stroke="none"
          d="M12 9.07C12.81 9.07 13.39 9.64 13.39 10.46C13.39 10.98 13.17 11.35 12.8 11.64C12.69 11.73 12.67 11.83 12.68 11.99L12.97 14.11C13.06 14.76 12.79 14.92 12 14.92C11.21 14.92 10.94 14.76 11.03 14.11L11.32 11.99C11.33 11.83 11.31 11.73 11.2 11.64C10.83 11.35 10.61 10.98 10.61 10.46C10.61 9.64 11.19 9.07 12 9.07Z"
        />
        <g data-part="left">
          <path
            data-fill="solid"
            stroke="none"
            d="M4.62 10.62V8.62C4.62 6.09 5.1 5.34 7.32 4.83C9.68 4.29 10.68 3.02 12 3.02V11.78C9.64 11.78 7.07 10.62 4.62 10.62Z"
          />
          <path d="M12 3.02C10.68 3.02 9.68 4.29 7.32 4.83C5.1 5.34 4.62 6.09 4.62 8.62V10.62C4.62 16.11 7.98 19.09 10.81 20.55C11.29 20.8 11.62 20.94 12 20.94ZM4.62 10.62C7.07 10.62 9.64 11.78 12 11.78" />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            stroke="none"
            d="M19.38 10.62C19.38 16.11 16.02 19.09 13.19 20.55C12.71 20.8 12.38 20.94 12 20.94V11.78C14.36 11.78 16.93 10.62 19.38 10.62Z"
          />
          <path d="M12 3.02C13.32 3.02 14.32 4.29 16.68 4.83C18.9 5.34 19.38 6.09 19.38 8.62V10.62C19.38 16.11 16.02 19.09 13.19 20.55C12.71 20.8 12.38 20.94 12 20.94ZM19.38 10.62C16.93 10.62 14.36 11.78 12 11.78" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
