import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book open. */
export function BookOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open">
      <g data-part="spread">
        <g data-part="binding">
          <path d="M2.73 18.98c3.42 0 6.32.44 9.27 2.39 2.95-1.95 5.85-2.39 9.27-2.39" />
        </g>
        <path
          data-fill="solid"
          d="M12 5.07c-2-1.52-4.15-2.15-6.84-2.15-2.21 0-3.04.84-3.04 3.06v6.86c0 2.21.83 3.05 3.04 3.05 2.69 0 4.84.63 6.84 2.15Z"
        />
        <path
          data-fill="solid"
          d="M12 5.07c2-1.52 4.15-2.15 6.84-2.15 2.21 0 3.04.84 3.04 3.06v6.86c0 2.21-.83 3.05-3.04 3.05-2.69 0-4.84.63-6.84 2.15Z"
        />
        <g data-part="leaf" opacity="0">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M12 5.07c2-1.52 4.15-2.15 6.84-2.15 2.21 0 3.04.84 3.04 3.06v6.86c0 2.21-.83 3.05-3.04 3.05-2.69 0-4.84.63-6.84 2.15Z"
          />
          <path data-fill="cutout" stroke="none" d="M21.41 6.71v6.13c0 1.93-.72 2.58-2.57 2.58q-1.48 0-2.6.29" />
        </g>
        <path data-fill="cutout" stroke="none" d="M12 3.3v12.04" />
        <g data-part="tip" opacity="0">
          <path d="M12 2.05v1.25" />
          <path
            data-fill="solid"
            stroke="none"
            d="M12 2.18q-.39 1.04-1.31 1.69v.68q1.31-.73 2.62 0v-.68Q12.39 3.22 12 2.18Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
