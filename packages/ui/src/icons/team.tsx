import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Team. */
export function TeamIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="team">
      <path data-part="right-arm" opacity="0" d="M14.29 14.99C13.03 12.93 13.035 11.66 12.205 8.2" />
      <path data-part="left-arm" opacity="0" d="M9.71 14.99C10.97 12.93 10.965 11.66 11.795 8.2" />
      <g data-part="left">
        <path
          data-fill="solid"
          d="M6.26 4.12C8.154 4.12 9.22 5.26 9.22 7.021C9.22 8.915 8.184 10.129 6.26 10.129C4.336 10.129 3.3 8.915 3.3 7.021C3.3 5.26 4.366 4.12 6.26 4.12Z"
        />
        <path
          data-fill="solid"
          d="M6.26 13.9C8.851 13.9 10.07 16.104 10.07 18.509C10.07 20.152 9.422 20.58 7.86 20.58H4.66C3.098 20.58 2.45 20.152 2.45 18.509C2.45 16.104 3.669 13.9 6.26 13.9Z"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M17.74 4.12C15.846 4.12 14.78 5.26 14.78 7.021C14.78 8.915 15.816 10.129 17.74 10.129C19.664 10.129 20.7 8.915 20.7 7.021C20.7 5.26 19.634 4.12 17.74 4.12Z"
        />
        <path
          data-fill="solid"
          d="M17.74 13.9C15.149 13.9 13.93 16.104 13.93 18.509C13.93 20.152 14.578 20.58 16.14 20.58H19.34C20.902 20.58 21.55 20.152 21.55 18.509C21.55 16.104 20.331 13.9 17.74 13.9Z"
        />
      </g>
    </AnimatedIcon>
  );
}
