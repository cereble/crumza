import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Toast. */
export function ToastIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="toast">
      <g data-part="left">
        <path
          data-fill="solid"
          d="M3.45 5.2L10.03 5.89Q10.08 7.77 9.69 10.42C9.3 13.09 7.95 14.09 5.86 13.87C3.77 13.65 2.66 12.39 2.83 9.7Q3 7.03 3.45 5.2Z"
        />
        <path d="M5.86 13.87L5.2 20.19M3.14 20.19Q5.21 20.03 7.21 20.61" />
        <path data-part="left-level" data-fill="cutout" d="M4.06 9.6C5.49 10.41 7.1 8.67 8.56 9.61" />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M20.55 5.2L13.97 5.89Q13.92 7.77 14.31 10.42C14.7 13.09 16.05 14.09 18.14 13.87C20.23 13.65 21.34 12.39 21.17 9.7Q21 7.03 20.55 5.2Z"
        />
        <path d="M18.14 13.87L18.8 20.19M20.86 20.19Q18.79 20.03 16.79 20.61" />
        <path data-part="right-level" data-fill="cutout" d="M19.94 9.6C18.51 10.41 16.9 8.67 15.44 9.61" />
      </g>
      <path
        data-part="chime"
        opacity="0"
        d="M12 1.62C12.49 2.57 12.79 2.85 13.93 3.36C12.79 3.87 12.49 4.15 12 5.1C11.51 4.15 11.21 3.87 10.07 3.36C11.21 2.85 11.51 2.57 12 1.62Z"
        stroke="none"
        fill="currentColor"
      />
    </AnimatedIcon>
  );
}
