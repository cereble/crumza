import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flying pages. */
export function FlyingPagesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flying-pages">
      <g data-part="spine">
        <g data-part="left">
          <path
            data-fill="solid"
            d="M12 12.69Q9.13 10.33 5.04 10.33c-2.12 0-2.89.8-2.89 2.93v3.14c0 2.13.77 2.93 2.89 2.93c3.56 0 4.96 2.27 6.96 2.27"
          />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            d="M12 12.69q2.87-2.36 6.96-2.36c2.12 0 2.89.8 2.89 2.93v3.14c0 2.13-.77 2.93-2.89 2.93c-3.56 0-4.96 2.27-6.96 2.27"
          />
        </g>
        <path d="M12 12.69v8.52" />
        <path data-fill="cutout" stroke="none" d="M12 9.72v9.51" />
      </g>
      <g data-part="star">
        <path
          data-fill="solid"
          d="M12 2.17c.76 1.66 1.57 2.35 3.52 3.09-1.95.74-2.76 1.43-3.52 3.09-.76-1.66-1.57-2.35-3.52-3.09 1.95-.74 2.76-1.43 3.52-3.09Z"
        />
      </g>
    </AnimatedIcon>
  );
}
