import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** More in circle. */
export function MoreInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-in-circle">
      <g data-part="case">
        <path data-fill="solid" d="M2.75 12A9.25 9.25 0 1 1 21.25 12A9.25 9.25 0 1 1 2.75 12Z" />
        <path
          data-part="left-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.85 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="left-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.85 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.15 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.15 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="left"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.28 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.72 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
      </g>
    </AnimatedIcon>
  );
}
