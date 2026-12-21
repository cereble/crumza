import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flame. */
export function FlameIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame">
      <g data-part="fire">
        <path
          data-fill="solid"
          d="M12 21.65C6.76 21.65 3.78 18.53 3.78 13.88c0-5.94 6.33-6.77 4.97-11.53 3.83.71 6.09 3.04 6.32 6.55 1.58-.67 2.49-1.92 2.76-3.69 1.28 1.79 2.39 4.22 2.39 8.8 0 4.43-2.95 7.64-8.22 7.64Z"
        />
        <g data-part="spark">
          <path
            data-fill="hole"
            d="M12 18.43c-1.79 0-3.08-1.06-3.08-2.86 0-1.9 2.22-2.89 2.48-5.19 1.92 1.3 3.68 3.09 3.68 5.19 0 1.8-1.29 2.86-3.08 2.86Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
