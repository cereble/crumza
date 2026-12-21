import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Iced drink. */
export function IcedDrinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="iced-drink">
      <g data-part="tumbler">
        <path data-part="straw-tip" d="M14.18 6.35l1.11-2.5c.49-1.11 1.01-1.35 2.16-1.35h1.71" />
        <path
          data-fill="solid"
          d="M7 6.4h10c2.64 0 3.39.81 3.04 3.45l-1 7.52c-.39 2.94-1.49 3.99-4.51 3.99H9.47c-3.02 0-4.12-1.05-4.51-3.99l-1-7.52C3.61 7.21 4.36 6.4 7 6.4Z"
        />
        <path
          data-part="upper-ice"
          data-fill="hole"
          d="M9.31 9.32l1.06.28q1.31.35.96 1.66l-.28 1.06q-.35 1.31-1.66.96l-1.06-.28q-1.31-.35-.96-1.66l.28-1.06q.35-1.31 1.66-.96Z"
        />
        <path
          data-part="lower-ice"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M13.38 15.34l1.18-.37q1.01-.31 1.32.7l.37 1.18q.31 1.01-.7 1.32l-1.18.37q-1.01.31-1.32-.7l-.37-1.18q-.31-1.01.7-1.32Z"
        />
      </g>
    </AnimatedIcon>
  );
}
