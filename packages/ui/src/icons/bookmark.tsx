import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bookmark. */
export function BookmarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark">
      <path
        data-part="ribbon"
        data-fill="solid"
        d="M10.6 3.02H13.4C17.93 3.02 19.21 4.26 19.21 8.81V18.46C19.21 21.16 18.4 21.5 16.12 20.06L13.82 18.61C12.39 17.71 11.61 17.71 10.18 18.61L7.88 20.06C5.6 21.5 4.79 21.16 4.79 18.46V8.81C4.79 4.26 6.07 3.02 10.6 3.02Z"
      />
      <path data-part="arrow" opacity="0" data-fill="cutout" d="M9.42 10.22L11.1 11.9Q12 12.8 12.9 11.9L14.58 10.22" />
      <path data-part="shaft" opacity="0" data-fill="cutout" d="M12 11.84V6.46" />
    </AnimatedIcon>
  );
}

/** Bookmark check. */
export function BookmarkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark-2">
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

/** Book ribbon. */
export function BookmarkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark-3">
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
