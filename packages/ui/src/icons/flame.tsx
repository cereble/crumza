import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flame. */
export function FlameIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame">
      <g data-part="fire">
        <path
          data-fill="solid"
          d="M12 21.65C6.76 21.65 3.78 18.53 3.78 13.88c0-5.94 6.33-6.77 4.97-11.53 3.83.71 6.09 3.04 6.32 6.55 1.58-.67 2.49-1.92 2.76-3.69 1.28 1.79 2.39 4.22 2.39 8.8 0 4.43-2.95 7.64-8.22 7.64Z"
        />
        <g data-part="spark">
          <path
            data-fill="hole"
            d="M12 18.43c-1.79 0-3.08-1.06-3.08-2.86 0-1.9 2.22-2.89 2.48-5.19 1.92 1.3 3.68 3.09 3.68 5.19 0 1.8-1.29 2.86-3.08 2.86Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Fire. */
export function FlameIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame-2">
      <g data-part="fire">
        <path
          data-fill="solid"
          d="M12 15.58c-3.57 0-5.88-2.33-5.88-5.36 0-1.48.36-2.61 1.29-3.9.56 1.64 1.55 2.45 3.24 2.83-.49-3.48.37-5.6 3.22-6.87-.57 3.27 4.06 4.11 4.06 8.08 0 3.16-2.45 5.22-5.93 5.22Z"
        />
      </g>
      <g data-part="kindling">
        <path d="M4.03 17.42c5.36 1.72 10.64 2.78 15.94 4.05" />
      </g>
      <g data-part="log">
        <path d="M4.03 21.47c5.3-1.27 10.58-2.33 15.94-4.05" />
      </g>
      <g data-part="ember" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M4.06 6.38C5.04 8.01 4.54 10.55 3.13 10.55c-.69 0-1.02-.48-1.02-.99 0-1.14 1.67-1.52 1.95-3.18Z"
        />
      </g>
      <g data-part="spark" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M19.72 5.52c-.92 1.78-.34 3.55.84 3.55.57 0 .89-.42.89-.9 0-.98-1.38-1.31-1.73-2.65Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Match. */
export function FlameIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame-3">
      <g data-part="strike" opacity="0">
        <path
          data-fill="solid"
          d="M5 17.2h14c1.94 0 2.63.48 2.63 2.26s-.69 2.26-2.63 2.26H5c-1.94 0-2.63-.48-2.63-2.26S3.06 17.2 5 17.2Z"
        />
        <path data-fill="cutout" d="M6.02 20.73l1.67-2.54M11.16 20.73l1.67-2.54M16.3 20.73l1.67-2.54" />
      </g>
      <g data-part="match">
        <path data-fill="ink" d="M4.14 20.86 14.75 10.25" />
        <g data-part="head" opacity="0">
          <path
            data-fill="always"
            d="M12.79 12.21c-.93-.93-.88-2.05.45-3.38 1.18-1.18 2.49-1.41 3.46-.44.98.97.74 2.29-.44 3.47-1.33 1.32-2.54 1.28-3.47.35Z"
          />
        </g>
        <g data-part="fire">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M14.75 15.69c-3.58 0-5.89-2.18-5.89-5.42 0-1.88.6-3.41 1.53-4.59.49 1.61 1.32 2.53 2.67 3.07-.17-3.49 1.1-5.44 4.04-6.53-.9 3.53 3.56 3.83 3.56 8.05 0 3.24-2.33 5.42-5.91 5.42Z"
          />
          <path data-fill="cutout" d="M14.47 12.24c1.71-.09 2.74-1.25 2.74-2.81" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
