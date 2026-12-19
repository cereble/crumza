import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File lock. */
export function FileLockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock">
      <g data-part="page">
        <path
          data-fill="solid"
          d="M9.08 2.38H13.24C14.91 2.38 15.43 2.74 16.59 3.9L18.48 5.79C19.75 7.06 20 7.59 20 9.85V15.91C20 20.27 18.7 21.62 14.92 21.62H9.08C5.3 21.62 4 20.27 4 15.91V8.09C4 3.73 5.3 2.38 9.08 2.38Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M14.55 2.59V5.03C14.55 6.63 15.17 7.12 16.77 7.12H19.52" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M14.55 3V1.5M19.1 7.12H20.9" />
        <g data-part="seal">
          <g data-part="shackle">
            <path data-fill="cutout" d="M9.53 12.63V11.99C9.53 9.99 10.25 9.14 12 9.14S14.47 9.99 14.47 11.99V12.63" />
          </g>
          <path
            data-fill="hole"
            d="M10.86 12.89H13.14C15.47 12.89 16.23 13.57 16.23 15.61V15.77C16.23 17.81 15.47 18.49 13.14 18.49H10.86C8.53 18.49 7.77 17.81 7.77 15.77V15.61C7.77 13.57 8.53 12.89 10.86 12.89Z"
          />
          <g data-part="latch">
            <path d="M11.73 15.69h.54" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Protected document. */
export function FileLockIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock-2">
      <g data-part="sheet">
        <path
          data-fill="solid"
          stroke="none"
          d="M8.84 21.1H7.57C3.85 21.1 2.63 19.95 2.63 15.93V9.45C2.63 7.42 2.91 6.93 4.18 5.66L5.97 3.87C6.78 3.06 7.41 2.77 9.3 2.77H11.92C15.21 2.77 16.59 3.91 16.8 6.91L16.86 7.76C13.99 7.96 12.16 8.92 11.48 11.84C10.96 14.08 9.75 13.5 9.75 17.9V20.56C9.75 21.55 9.56 21.95 8.84 21.95Z"
        />
        <path d="M8.84 21.1H7.57C3.85 21.1 2.63 19.95 2.63 15.93V9.45C2.63 7.42 2.91 6.93 4.18 5.66L5.97 3.87C6.78 3.06 7.41 2.77 9.3 2.77H11.92C15.21 2.77 16.59 3.91 16.8 6.91" />
        <path data-fill="cutout" strokeLinecap="butt" d="M7.89 2.93V5.27C7.89 7.3 7.39 7.86 5.37 7.86H2.86" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M7.89 3.34V1.89M3.53 7.86H1.74" />
        <g data-part="middle">
          <path data-fill="cutout" d="M6.37 11.92H9.21" />
        </g>
        <g data-part="last">
          <path data-fill="cutout" d="M6.37 16.35H7.62" />
        </g>
      </g>
      <g data-part="lock">
        <path d="M14.27 15.1V14.2C14.27 11.84 15.03 10.95 16.82 10.95S19.37 11.84 19.37 14.2V15.1" />
        <path
          data-fill="solid"
          d="M15.6 15.21H18.04C20.61 15.21 21.45 15.89 21.45 18.21C21.45 20.53 20.61 21.21 18.04 21.21H15.6C13.03 21.21 12.19 20.53 12.19 18.21C12.19 15.89 13.03 15.21 15.6 15.21Z"
        />
        <g data-part="key">
          <path data-fill="cutout" d="M16.82 17.81V18.61" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Locked files. */
export function FileLockIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock-3">
      <g data-part="file">
        <g data-part="shackle">
          <path data-fill="ink" d="M7.91 9.67V7.82C7.91 4.68 9.16 3.28 12 3.28S16.09 4.68 16.09 7.82V9.67" />
        </g>
        <path
          data-fill="surface"
          d="M8.91 9.33H15.09C18.8 9.33 20.08 10.5 20.08 14.08V14.29C20.08 15.9 19.82 16.41 18.77 17.46L16.54 19.69C15.49 20.74 14.98 21 13.37 21H8.91C5.2 21 3.92 19.83 3.92 16.25V14.08C3.92 10.5 5.2 9.33 8.91 9.33Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M19.92 15.73H17.6C15.63 15.73 14.81 16.55 14.81 18.52V20.84" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M19.55 15.73H20.99M14.81 20.47V21.91" />
        <g data-part="title">
          <path data-fill="cutout" d="M7.78 13.04H14.3" />
        </g>
        <g data-part="line">
          <path data-fill="cutout" d="M7.78 17H11.28" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
