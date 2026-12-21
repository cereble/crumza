import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bookmark check. */
export function BookmarkCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark-check">
      <g data-part="ribbon">
        <path
          data-fill="solid"
          d="M10.5 2.96h3c4.39 0 5.7 1.31 5.7 5.7v10.3c0 2.12-.78 2.45-2.65 1.39l-3.32-1.88q-1.23-.7-2.46 0l-3.32 1.88C5.58 21.41 4.8 21.08 4.8 18.96V8.66C4.8 4.27 6.11 2.96 10.5 2.96Z"
        />
        <path
          data-part="check"
          data-fill="cutout"
          d="M8.25 10.47L9.93 12.15Q10.48 12.7 10.9 12.7Q11.32 12.7 11.87 12.15L15.75 8.27"
        />
        <path data-part="snippet" data-fill="cutout" opacity="0" d="M8.5 6.5h3.5" />
        <g data-part="line" opacity="0">
          <path data-fill="cutout" d="M8.5 6.5h3.5" />
          <path data-part="end" data-fill="cutout" d="M12 6.5h3.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
