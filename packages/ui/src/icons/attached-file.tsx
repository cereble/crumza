import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Attached file. */
export function AttachedFileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="attached-file">
      <g data-part="page">
        <g data-part="clasp">
          <path d="M7.86 6.5V4.87C7.86 3.22 8.62 2.4 10.08 2.4C11.54 2.4 12.3 3.22 12.3 4.87V6.5" />
        </g>
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M9.35 6.35H14.65C18.45 6.35 19.83 7.78 19.83 11.5V16.46C19.83 20.18 18.45 21.61 14.65 21.61H9.35C5.55 21.61 4.17 20.18 4.17 16.46V11.5C4.17 7.78 5.55 6.35 9.35 6.35Z"
        />
        <g data-part="clasp">
          <path
            data-fill="cutout"
            d="M7.86 7.08V8.38C7.86 9.92 8.62 10.66 10.08 10.66C11.54 10.66 12.3 9.92 12.3 8.38V7.08"
          />
        </g>
        <g data-part="long">
          <path data-fill="cutout" d="M8.1 14.35H15.9" />
        </g>
        <g data-part="short">
          <path data-fill="cutout" d="M8.1 17.93H12.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
