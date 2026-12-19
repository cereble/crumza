import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cup soda. */
export function CupSodaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda">
      <g data-part="cup">
        <path
          data-fill="solid"
          d="M19.06 7.69L17.81 17.11C17.36 20.48 16.64 21.08 13.23 21.08H10.77C7.36 21.08 6.64 20.48 6.19 17.11L4.94 7.69"
        />
        <path d="M3.51 7.54H20.49" />
      </g>
      <path data-part="straw" d="M11.5 7.4L12.38 4.83C12.84 3.49 13.43 3.08 14.83 3.08H17.06" />
      <path data-part="wave" data-fill="cutout" d="M8.86 11.53C11.27 9.54 12.85 13.15 15.14 10.94" />
      <circle data-part="bubble" data-fill="hole" stroke="none" fill="currentColor" cx="10.12" cy="15.55" r="1.09" />
      <circle data-part="fizz" data-fill="hole" stroke="none" fill="currentColor" cx="13.77" cy="16.93" r=".92" />
    </AnimatedIcon>
  );
}

/** Smoothie. */
export function CupSodaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda-2">
      <g data-part="tumbler">
        <path data-part="tube" d="M12.98 4.99l.82-1.61c.51-1 1.04-1.08 2.34-1.08h2.16" />
        <path
          data-fill="solid"
          d="M5.64 10.06h12.72l-1.09 7.72c-.39 2.73-1.22 3.53-4.18 3.53h-2.18c-2.96 0-3.79-.8-4.18-3.53Z"
        />
        <path d="M5.67 10.06c.37-3.24 2.73-5.12 6.33-5.12s5.96 1.88 6.33 5.12" />
        <path d="M4.15 10.06h15.7" />
        <circle data-part="top-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="13.4" r="1.27" />
        <circle data-part="left-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="10.1" cy="16.76" r="1" />
        <circle data-part="right-pearl" data-fill="hole" fill="currentColor" stroke="none" cx="13.9" cy="16.76" r="1" />
      </g>
    </AnimatedIcon>
  );
}

/** Iced drink. */
export function CupSodaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda-3">
      <g data-part="tumbler">
        <path data-part="straw-tip" d="M14.18 6.35l1.11-2.5c.49-1.11 1.01-1.35 2.16-1.35h1.71" />
        <path
          data-fill="solid"
          d="M7 6.4h10c2.64 0 3.39.81 3.04 3.45l-1 7.52c-.39 2.94-1.49 3.99-4.51 3.99H9.47c-3.02 0-4.12-1.05-4.51-3.99l-1-7.52C3.61 7.21 4.36 6.4 7 6.4Z"
        />
        <path
          data-part="upper-ice"
          data-fill="hole"
          d="M9.31 9.32l1.06.28q1.31.35.96 1.66l-.28 1.06q-.35 1.31-1.66.96l-1.06-.28q-1.31-.35-.96-1.66l.28-1.06q.35-1.31 1.66-.96Z"
        />
        <path
          data-part="lower-ice"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M13.38 15.34l1.18-.37q1.01-.31 1.32.7l.37 1.18q.31 1.01-.7 1.32l-1.18.37q-1.01.31-1.32-.7l-.37-1.18q-.31-1.01.7-1.32Z"
        />
      </g>
    </AnimatedIcon>
  );
}
