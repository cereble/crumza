import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sign form. */
export function SignFormIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sign-form">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M7.74 4.92H12.12C15.98 4.92 17.2 6.14 17.2 10V16.2C17.2 20.06 15.98 21.28 12.12 21.28H7.74C3.88 21.28 2.66 20.06 2.66 16.2V10C2.66 6.14 3.88 4.92 7.74 4.92Z"
        />
        <path
          data-fill="surface"
          d="M6.42 5.93C6.35 5.72 6.32 5.32 6.32 4.87C6.32 3.16 6.87 2.6 8.64 2.6H11.22C12.99 2.6 13.54 3.16 13.54 4.87C13.54 5.32 13.51 5.72 13.44 5.93"
        />
        <path data-fill="cutout" d="M6.42 5.93C6.71 6.8 7.26 7.06 8.64 7.06H11.22C12.6 7.06 13.15 6.8 13.44 5.93" />
        <path
          data-fill="cutout"
          d="M6.36 10.78H11.61M6.36 16.58C7.24 15.17 7.94 14.44 8.95 16.04C9.79 17.34 10.38 16.56 11.36 15.34"
        />
      </g>
      <g data-part="pen">
        <path
          data-fill="paper"
          stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.02 20.69L12.77 18.04Q12.94 17.36 13.54 16.74L17.43 12.85A2.84 2.84 0 0 1 21.45 16.87L17.56 20.76Q16.94 21.36 16.26 21.53L13.61 22.28Q11.55 22.75 12.02 20.69Z"
        />
        <path
          data-fill="surface"
          d="M13.16 21.14L13.79 18.67Q13.94 18.14 14.32 17.76L18.33 13.75A1.57 1.57 0 0 1 20.55 15.97L16.44 19.98Q16.06 20.36 15.53 20.51Z"
        />
      </g>
    </AnimatedIcon>
  );
}
