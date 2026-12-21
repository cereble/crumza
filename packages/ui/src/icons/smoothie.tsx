import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Smoothie. */
export function SmoothieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smoothie">
      <g data-part="tumbler">
        <path data-part="tube" d="M12.98 4.99l.82-1.61c.51-1 1.04-1.08 2.34-1.08h2.16" />
        <path
          data-fill="solid"
          d="M5.64 10.06h12.72l-1.09 7.72c-.39 2.73-1.22 3.53-4.18 3.53h-2.18c-2.96 0-3.79-.8-4.18-3.53Z"
        />
        <path d="M5.67 10.06c.37-3.24 2.73-5.12 6.33-5.12s5.96 1.88 6.33 5.12" />
        <path d="M4.15 10.06h15.7" />
        <circle data-part="top-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="13.4" r="1.27" />
        <circle data-part="left-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="10.1" cy="16.76" r="1" />
        <circle data-part="right-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="13.9" cy="16.76" r="1" />
      </g>
    </AnimatedIcon>
  );
}
