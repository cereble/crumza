import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book open, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open">
      <g data-part="puff-l">
        <path d="M.5 7.5H-1M.5 11.5H-1.5M.5 15.5H-1" />
      </g>
      <g data-part="puff-r">
        <path d="M23.5 7.5H25M23.5 11.5h2M23.5 15.5H25" />
      </g>
      <g data-part="spread">
        <path data-fill="knockout" d="M12 7v14a3 3 0 0 0-3-3H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4z" />
        <path data-fill="knockout" d="M12 7v14a3 3 0 0 1 3-3h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4z" />
        <g data-part="leaf-c">
          <path data-fill="knockout" d="M12 7v14a3 3 0 0 1 3-3h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4z" />
        </g>
        <g data-part="leaf-b">
          <path data-fill="knockout" d="M12 7v14a3 3 0 0 1 3-3h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4z" />
        </g>
        <g data-part="leaf-a">
          <path data-fill="knockout" d="M12 7v14a3 3 0 0 1 3-3h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Book open 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookOpenIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open-2">
      <g data-part="glint">
        <path d="M15.11 1.89L16.38 0.62" />
        <path d="M15.11 8.11L16.38 9.38" />
        <path d="M8.89 8.11L7.62 9.38" />
        <path d="M8.89 1.89L7.62 0.62" />
      </g>
      <g data-part="star">
        <path data-fill="solid" d="M12 2Q12.66 4.34 15 5Q12.66 5.66 12 8Q11.34 5.66 9 5Q11.34 4.34 12 2z" />
      </g>
      <g data-part="fly">
        <g data-part="wing-l">
          <path data-fill="solid" d="M12 12C9.5 9.5 6 9 2.5 10v8c3.5-1 7-.5 9.5 2z" />
        </g>
        <g data-part="wing-r">
          <path data-fill="solid" d="M12 12c2.5-2.5 6-3 9.5-2v8c-3.5-1-7-.5-9.5 2z" />
        </g>
        <path data-fill="cutout" d="M12 12v8" />
      </g>
    </AnimatedIcon>
  );
}

/** Book open 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookOpenIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open-3">
      <g data-part="burst">
        <path d="M18.1 0.43L19.1 -1.3" />
        <path d="M24.2 11L26.2 11" />
        <path d="M18.1 21.57L19.1 23.3" />
        <path d="M5.9 21.57L4.9 23.3" />
        <path d="M-0.2 11L-2.2 11" />
        <path d="M5.9 0.43L4.9 -1.3" />
      </g>
      <g data-part="book">
        <g data-part="ribbon">
          <path d="M12 18.5v3.5" />
        </g>
        <g data-part="page-l">
          <path data-fill="solid" d="M12 3.5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8z" />
          <path data-fill="cutout" data-part="l1" pathLength="1" d="M5.5 7.5H9" />
          <path data-fill="cutout" data-part="l2" pathLength="1" d="M5.5 11H9" />
          <path data-fill="cutout" data-part="l3" pathLength="1" d="M5.5 14.5H7" />
        </g>
        <g data-part="page-r">
          <path data-fill="solid" d="M12 3.5h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8z" />
          <path data-fill="cutout" data-part="l4" pathLength="1" d="M15 7.5h3.5" />
          <path data-fill="cutout" data-part="l5" pathLength="1" d="M15 11h3.5" />
          <path data-fill="cutout" data-part="l6" pathLength="1" d="M15 14.5h1.5" />
        </g>
        <path data-fill="cutout" d="M12 3.5v15" />
      </g>
    </AnimatedIcon>
  );
}
