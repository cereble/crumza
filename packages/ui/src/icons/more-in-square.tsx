import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** More in square. */
export function MoreInSquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-in-square">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <path data-part="upper-rail" opacity="0" data-fill="cutout" d="M6.75 7.25H17.25" />
        <path data-part="middle-rail" opacity="0" data-fill="cutout" d="M6.75 12H17.25" />
        <path data-part="lower-rail" opacity="0" data-fill="cutout" d="M6.75 16.75H17.25" />
        <path
          data-part="left"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.18 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
        <path
          data-part="middle"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
        <path
          data-part="right"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.82 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
      </g>
    </AnimatedIcon>
  );
}
