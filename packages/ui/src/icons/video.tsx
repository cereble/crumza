import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Video. */
export function VideoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video">
      <path
        data-part="barrel"
        data-fill="solid"
        d="M13.2 10.79L19.15 7.53C20.56 6.76 21.16 7.11 21.16 8.72V15.28C21.16 16.89 20.56 17.24 19.15 16.47L13.2 13.21Z"
      />
      <g data-part="recorder">
        <path
          data-fill="surface"
          d="M7.11 5.99H10.47C13.78 5.99 14.91 7.12 14.91 10.43V13.57C14.91 16.88 13.78 18.01 10.47 18.01H7.11C3.8 18.01 2.67 16.88 2.67 13.57V10.43C2.67 7.12 3.8 5.99 7.11 5.99Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.99" cy="10.26" r="1.39" />
      </g>
    </AnimatedIcon>
  );
}

/** Movie. */
export function VideoIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video-2">
      <g data-part="slate">
        <path
          data-fill="solid"
          d="M3.08 12.2q0-1.41 1.52-1.41h14.8q1.52 0 1.52 1.41v4.34c0 3.67-1.52 4.51-4.8 4.51H7.88c-3.28 0-4.8-.84-4.8-4.51Z"
        />
        <g data-part="clapper">
          <path
            data-fill="solid"
            d="M4.231 6.633 16.662 3.186Q19.254 2.467 19.778 4.356Q20.301 6.244 17.709 6.963L5.278 10.411Q3.11 11.012 2.586 9.123Q2.063 7.234 4.231 6.633Z"
          />
          <path data-fill="cutout" d="M6.797 6.793 8.957 8.519M12.627 5.176 14.787 6.902" />
        </g>
        <path
          data-part="play"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.84 14.23c0-1.34.7-1.77 1.96-1.08l2.91 1.62c1.23.7 1.23 1.61 0 2.31l-2.91 1.62c-1.26.69-1.96.26-1.96-1.08Z"
        />
        <path
          data-part="next"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.84 14.23c0-1.34.7-1.77 1.96-1.08l2.91 1.62c1.23.7 1.23 1.61 0 2.31l-2.91 1.62c-1.26.69-1.96.26-1.96-1.08Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Film. */
export function VideoIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video-3">
      <g data-part="carrier">
        <g data-part="film">
          <path d="M10.84 20.08H14.32C17.14 20.08 18.02 22.18 20.91 19.43" />
        </g>
        <circle data-fill="solid" cx="10.84" cy="11.58" r="8.5" />
        <g data-part="openings">
          <path
            data-fill="hole"
            d="M10.84 5.77C12.03 5.77 12.64 6.19 12.44 7.14C12.21 8.24 11.79 8.84 10.84 8.84S9.47 8.24 9.24 7.14C9.04 6.19 9.65 5.77 10.84 5.77ZM16.366 9.785C16.733 10.916 16.522 11.626 15.557 11.73C14.44 11.851 13.739 11.637 13.446 10.733S13.593 9.245 14.568 8.686C15.41 8.202 15.998 8.653 16.366 9.785ZM14.255 16.28C13.292 16.98 12.552 16.999 12.155 16.112C11.695 15.087 11.682 14.355 12.451 13.797S13.912 13.477 14.744 14.232C15.464 14.883 15.218 15.581 14.255 16.28ZM7.425 16.28C6.462 15.581 6.216 14.883 6.936 14.232C7.768 13.477 8.461 13.238 9.229 13.797S9.985 15.087 9.525 16.112C9.128 16.999 8.388 16.98 7.425 16.28ZM5.314 9.785C5.682 8.653 6.27 8.202 7.112 8.686C8.087 9.245 8.528 9.83 8.234 10.733S7.24 11.851 6.123 11.73C5.158 11.626 4.947 10.916 5.314 9.785Z"
            stroke="none"
            fill="currentColor"
          />
        </g>
        <circle data-fill="hole" cx="10.84" cy="11.58" r="0.94" stroke="none" fill="currentColor" />
      </g>
    </AnimatedIcon>
  );
}
