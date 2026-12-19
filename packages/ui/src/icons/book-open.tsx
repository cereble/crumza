import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book open. */
export function BookOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open">
      <g data-part="spread">
        <g data-part="binding">
          <path d="M2.73 18.98c3.42 0 6.32.44 9.27 2.39 2.95-1.95 5.85-2.39 9.27-2.39" />
        </g>
        <path
          data-fill="solid"
          d="M12 5.07c-2-1.52-4.15-2.15-6.84-2.15-2.21 0-3.04.84-3.04 3.06v6.86c0 2.21.83 3.05 3.04 3.05 2.69 0 4.84.63 6.84 2.15Z"
        />
        <path
          data-fill="solid"
          d="M12 5.07c2-1.52 4.15-2.15 6.84-2.15 2.21 0 3.04.84 3.04 3.06v6.86c0 2.21-.83 3.05-3.04 3.05-2.69 0-4.84.63-6.84 2.15Z"
        />
        <g data-part="leaf" opacity="0">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M12 5.07c2-1.52 4.15-2.15 6.84-2.15 2.21 0 3.04.84 3.04 3.06v6.86c0 2.21-.83 3.05-3.04 3.05-2.69 0-4.84.63-6.84 2.15Z"
          />
          <path data-fill="cutout" stroke="none" d="M21.41 6.71v6.13c0 1.93-.72 2.58-2.57 2.58q-1.48 0-2.6.29" />
        </g>
        <path data-fill="cutout" stroke="none" d="M12 3.3v12.04" />
        <g data-part="tip" opacity="0">
          <path d="M12 2.05v1.25" />
          <path
            data-fill="solid"
            stroke="none"
            d="M12 2.18q-.39 1.04-1.31 1.69v.68q1.31-.73 2.62 0v-.68Q12.39 3.22 12 2.18Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Flying pages. */
export function BookOpenIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open-2">
      <g data-part="spine">
        <g data-part="left">
          <path
            data-fill="solid"
            d="M12 12.69Q9.13 10.33 5.04 10.33c-2.12 0-2.89.8-2.89 2.93v3.14c0 2.13.77 2.93 2.89 2.93c3.56 0 4.96 2.27 6.96 2.27"
          />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            d="M12 12.69q2.87-2.36 6.96-2.36c2.12 0 2.89.8 2.89 2.93v3.14c0 2.13-.77 2.93-2.89 2.93c-3.56 0-4.96 2.27-6.96 2.27"
          />
        </g>
        <path d="M12 12.69v8.52" />
        <path data-fill="cutout" stroke="none" d="M12 9.72v9.51" />
      </g>
      <g data-part="star">
        <path
          data-fill="solid"
          d="M12 2.17c.76 1.66 1.57 2.35 3.52 3.09-1.95.74-2.76 1.43-3.52 3.09-.76-1.66-1.57-2.35-3.52-3.09 1.95-.74 2.76-1.43 3.52-3.09Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Reading. */
export function BookOpenIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-open-3">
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
