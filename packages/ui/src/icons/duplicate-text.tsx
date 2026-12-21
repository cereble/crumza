import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Duplicate text. */
export function DuplicateTextIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="duplicate-text">
      <g data-part="source">
        <path d="M7.45 2.6H12.15C15.55 2.6 16.65 3.7 16.65 7.1V12.7C16.65 16.1 15.55 17.2 12.15 17.2H7.45C4.05 17.2 2.95 16.1 2.95 12.7V7.1C2.95 3.7 4.05 2.6 7.45 2.6Z" />
      </g>
      <g data-part="reprint">
        <path
          data-fill="surface"
          d="M11.85 6.8H16.55C19.95 6.8 21.05 7.9 21.05 11.3V16.9C21.05 20.3 19.95 21.4 16.55 21.4H11.85C8.45 21.4 7.35 20.3 7.35 16.9V11.3C7.35 7.9 8.45 6.8 11.85 6.8Z"
        />
        <path data-part="heading" data-fill="cutout" d="M10.95 10.56H17.45" />
        <path data-part="body" data-fill="cutout" d="M10.95 14.1H17.45" />
        <path data-part="ending" data-fill="cutout" d="M10.95 17.64H14.72" />
      </g>
    </AnimatedIcon>
  );
}
