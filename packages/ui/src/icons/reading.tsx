import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Reading. */
export function ReadingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="reading">
      <g data-part="book">
        <path
          data-fill="solid"
          d="M12 5.19c-1.87-1.27-4.1-1.98-6.74-1.98-2.37 0-3.1.82-3.1 3.18v9.34c0 2.28.73 3.11 3.1 3.11 2.64 0 4.87.71 6.74 1.98 1.87-1.27 4.1-1.98 6.74-1.98 2.37 0 3.1-.83 3.1-3.11V6.39c0-2.36-.73-3.18-3.1-3.18-2.64 0-4.87.71-6.74 1.98Z"
        />
        <path d="M12 18.45v2.37" />
        <path data-fill="cutout" d="M12 5.19v13.26" />
        <path data-fill="cutout" stroke="none" d="M12 3.8v2.36" />
        <g data-part="title">
          <path data-fill="cutout" d="M5.3 6.95c1.46 0 2.53.16 3.61.54" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" d="M5.3 10.91c1.46 0 2.53.16 3.61.54" />
        </g>
        <g data-part="end">
          <path data-fill="cutout" d="M5.3 14.87q1.19 0 2.06.16" />
        </g>
        <g data-part="opening">
          <path data-fill="cutout" d="M15.09 7.49c1.08-.38 2.15-.54 3.61-.54" />
        </g>
        <g data-part="line">
          <path data-fill="cutout" d="M15.09 11.45c1.08-.38 2.15-.54 3.61-.54" />
        </g>
        <g data-part="last">
          <path data-fill="cutout" d="M15.09 15.41q.97-.34 2.1-.46" />
        </g>
        <g data-part="bookmark" opacity="0">
          <path data-fill="hole" d="M15.09 3.72v7.53l1.8-1.46 1.81 1.38V3.21q-1.96 0-3.61.51Z" />
          <path data-fill="cutout" stroke="none" d="M18.7 2.78q-1.95 0-3.61.51" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
