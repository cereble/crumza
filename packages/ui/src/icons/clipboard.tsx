import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clipboard. */
export function ClipboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard">
      <path
        data-part="board"
        data-fill="solid"
        d="M9.13 4.88H14.87C18.85 4.88 20.05 6.07 20.05 10.06V16.11C20.05 20.1 18.85 21.29 14.87 21.29H9.13C5.15 21.29 3.95 20.1 3.95 16.11V10.06C3.95 6.07 5.15 4.88 9.13 4.88Z"
      />
      <path data-part="long" data-fill="cutout" d="M8.4 11.87H15.6" />
      <path data-part="short" data-fill="cutout" d="M8.36 16.51H12.18" />
      <g data-part="clip">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.31 5.97C8.24 5.76 8.21 5.31 8.21 4.85C8.21 3.14 8.76 2.58 10.53 2.58H13.47C15.24 2.58 15.79 3.14 15.79 4.85C15.79 5.31 15.76 5.76 15.69 5.97"
        />
        <path data-fill="cutout" d="M8.31 5.97C8.6 6.84 9.15 7.1 10.53 7.1H13.47C14.85 7.1 15.4 6.84 15.69 5.97" />
      </g>
    </AnimatedIcon>
  );
}

/** Checklist. */
export function ClipboardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard-2">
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

/** Sign form. */
export function ClipboardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard-3">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M7.74 4.92H12.12C15.98 4.92 17.2 6.14 17.2 10V16.2C17.2 20.06 15.98 21.28 12.12 21.28H7.74C3.88 21.28 2.66 20.06 2.66 16.2V10C2.66 6.14 3.88 4.92 7.74 4.92Z"
        />
        <path
          data-fill="surface"
          d="M6.42 5.93C6.35 5.72 6.32 5.32 6.32 4.87C6.32 3.16 6.87 2.6 8.64 2.6H11.22C12.99 2.6 13.54 3.16 13.54 4.87C13.54 5.32 13.51 5.72 13.44 5.93"
        />
        <path data-fill="cutout" d="M6.42 5.93C6.71 6.8 7.26 7.06 8.64 7.06H11.22C12.6 7.06 13.15 6.8 13.44 5.93" />
        <path
          data-fill="cutout"
          d="M6.36 10.78H11.61M6.36 16.58C7.24 15.17 7.94 14.44 8.95 16.04C9.79 17.34 10.38 16.56 11.36 15.34"
        />
      </g>
      <g data-part="pen">
        <path
          data-fill="paper"
          stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.02 20.69L12.77 18.04Q12.94 17.36 13.54 16.74L17.43 12.85A2.84 2.84 0 0 1 21.45 16.87L17.56 20.76Q16.94 21.36 16.26 21.53L13.61 22.28Q11.55 22.75 12.02 20.69Z"
        />
        <path
          data-fill="surface"
          d="M13.16 21.14L13.79 18.67Q13.94 18.14 14.32 17.76L18.33 13.75A1.57 1.57 0 0 1 20.55 15.97L16.44 19.98Q16.06 20.36 15.53 20.51Z"
        />
      </g>
    </AnimatedIcon>
  );
}
