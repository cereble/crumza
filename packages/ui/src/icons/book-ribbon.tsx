import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book ribbon. */
export function BookRibbonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-ribbon">
      <g data-part="book">
        <path d="M4 18.4c0 1.58 1.35 2.4 3.72 2.4h11.21q1.07 0 .82-1.05c-.41-1.63-.82-4.3-1.37-7.05" />
        <path data-part="leaf" opacity="0" d="M10.42 17.9h5.58" />
        <g data-part="cover">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M4 18.4V7.8c0-3.35 1.25-4.6 4.6-4.6h7.1c3.15 0 4.3 1.05 4.3 4.14v7.06q0 1.7-1.76 1.7H7.72C5.51 16.1 4 16.87 4 18.4Z"
          />
          <g data-part="tab">
            <path data-fill="cutout" strokeLinecap="butt" d="M8.51 3.78v4.2m6.44-4.2v4.2" />
            <path
              data-fill="cutout"
              data-part="tail"
              d="M8.51 6.62v4.41q0 1.46 1.14.56l1.36-1.14q.72-.66 1.44 0l1.36 1.14q1.14.9 1.14-.56V6.62"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
