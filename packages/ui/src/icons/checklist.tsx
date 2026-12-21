import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Checklist. */
export function ChecklistIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="checklist">
      <g data-part="swing">
        <path
          data-fill="solid"
          d="M9.14 4.2H14.86C19.23 4.2 20.33 5.51 20.33 9.52V16.4C20.33 20.43 19.04 21.73 14.89 21.73H9.11C4.96 21.73 3.67 20.43 3.67 16.4V9.52C3.67 5.51 4.77 4.2 9.14 4.2Z"
        />
        <g data-part="clasp">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M10.62 2.17H13.38C15.11 2.17 15.76 2.75 15.76 4.27S15.11 6.37 13.38 6.37H10.62C8.89 6.37 8.24 5.79 8.24 4.27S8.89 2.17 10.62 2.17Z"
          />
          <path
            data-fill="cutout"
            d="M15.76 4.27C15.76 5.79 15.11 6.37 13.38 6.37H10.62C8.89 6.37 8.24 5.79 8.24 4.27"
          />
        </g>
        <path data-fill="cutout" d="M12.79 10.26H17M12.79 14.18H17M12.79 18.11H15.82" />
        <circle data-part="top-dot" data-fill="hole" fill="currentColor" stroke="none" cx="8.35" cy="10.26" r="1.14" />
        <path data-part="top-tick" opacity="0" data-fill="cutout" d="M6.77 10.26l.88.81q.33.31.62-.02l1.74-1.84" />
        <circle
          data-part="middle-dot"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          cx="8.35"
          cy="14.18"
          r="1.14"
        />
        <path data-part="middle-tick" opacity="0" data-fill="cutout" d="M6.77 14.18l.88.81q.33.31.62-.02l1.74-1.84" />
        <circle
          data-part="bottom-dot"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          cx="8.35"
          cy="18.11"
          r="1.14"
        />
        <path data-part="bottom-tick" opacity="0" data-fill="cutout" d="M6.77 18.11l.88.81q.33.31.62-.02l1.74-1.84" />
      </g>
    </AnimatedIcon>
  );
}
