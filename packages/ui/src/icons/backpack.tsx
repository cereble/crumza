import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Backpack. */
export function BackpackIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="backpack">
      <g data-part="shell">
        <path d="M8.76 6.22C8.76 2.92 9.33 2.21 12 2.21S15.24 2.92 15.24 6.22" />
        <path
          data-fill="solid"
          d="M12 5.82C18.12 5.82 20.48 8.82 20.48 15.96C20.48 19.47 19.55 21.3 15.32 21.3H8.68C4.45 21.3 3.52 19.47 3.52 15.96C3.52 8.82 5.88 5.82 12 5.82Z"
        />
        <path
          data-fill="cutout"
          d="M10.57 8.94H13.43M9.63 12.12H14.37C16.55 12.12 17.22 12.76 17.22 14.82V15.55C17.22 17.64 16.55 18.28 14.37 18.28H9.63C7.45 18.28 6.78 17.64 6.78 15.55V14.82C6.78 12.76 7.45 12.12 9.63 12.12Z"
        />
      </g>
      <path data-part="slider" data-fill="cutout" d="M10.12 12.12V14.9" />
    </AnimatedIcon>
  );
}
