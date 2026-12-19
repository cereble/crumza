import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cake. */
export function CakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake">
      <g data-part="cake">
        <path data-fill="solid" d="M4.13 20.94v-5.97c0-2.95 1.04-4.03 4.01-4.03h7.72c2.97 0 4.01 1.08 4.01 4.03v5.97" />
        <g data-part="icing">
          <path
            data-fill="cutout"
            d="M5.15 14.41c1.88.51 1.57 3.02 3.78 3.02 2.43 0 1.69-3.34 3.78-3.34 1.83 0 1.28 2.23 3.16 2.23 1.68 0 1.53-1.39 2.98-1.91"
          />
        </g>
        <g data-part="candle">
          <path data-fill="always" stroke="none" d="M10.6 11.13V9.28c0-1.14.34-1.46 1.4-1.46s1.4.32 1.4 1.46v1.85Z" />
          <g data-part="smoke" opacity="0">
            <path
              data-fill="always"
              stroke="none"
              d="M11.55 6.6c-.51-1.06.22-2.31 1.97-2.84 2.64-.8.96-1.54.2-2.07-.28-.21-.17-.57.2-.56 2.31.07 3.84 2.91 1.25 4.04-1.54.67-2.32.38-2.74 1.35-.25.57-.7.42-.88.08Z"
            />
          </g>
          <g data-part="flame">
            <path
              data-fill="always"
              stroke="none"
              d="M11.94 6.26C10.8 6.26 9.8 5.4 9.8 4.08c0-1.51 1.33-2.59 2.38-3.04.22-.09.4.02.41.26.05 1.36 1.59 1.57 1.59 2.96 0 1.22-.96 2-2.24 2Z"
            />
          </g>
        </g>
      </g>
      <path d="M2.1 20.61q.87.49 2.13.49h15.54q1.26 0 2.13-.49" />
    </AnimatedIcon>
  );
}

/** Cake slice. */
export function CakeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake-2">
      <g data-part="slice">
        <path
          data-fill="solid"
          d="M2.84 14.11c0-1.32.38-1.91 1.6-2.56l8.48-4.49c1.54-.82 2.29-.74 3.61-.07 3.04 1.53 4.63 3.95 4.63 7.23v3.19c0 2.87-1.01 3.93-4 3.93H6.84c-2.99 0-4-1.06-4-3.93Z"
        />
        <path data-fill="cutout" d="M3.84 12.99h16.32" />
        <g data-part="cream">
          <path
            data-fill="cutout"
            d="M4.01 17.15c2.31 0 2.07-.53 4.02-.53 1.93 0 2 .92 3.97.92 1.98 0 2.04-.92 3.97-.92 1.95 0 1.71.53 4.02.53"
          />
        </g>
        <g data-part="cherry">
          <path data-fill="hole" stroke="none" d="M4.28 6.6a4.35 4.35 0 1 1 8.7 0 4.35 4.35 0 1 1-8.7 0Z" />
          <g data-part="stem">
            <path d="M8.69 4.78c.22-1.84 1.39-2.8 3.19-2.74" />
          </g>
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M8.63 4.5c1.53-.23 2.54.7 2.43 2.16-.1 1.39-1.14 2.26-2.4 2.26s-2.32-.87-2.46-2.26c-.14-1.47.9-2.39 2.43-2.16Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Wedding cake. */
export function CakeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake-3">
      <g data-part="base">
        <path
          data-fill="solid"
          d="M5.31 16.24c-2.13 0-2.89.76-2.89 2.71s.76 2.71 2.89 2.71h13.38c2.13 0 2.89-.76 2.89-2.71s-.76-2.71-2.89-2.71"
        />
        <g data-part="middle">
          <path data-fill="solid" d="M5.31 16.24v-1.69c0-1.71.64-2.4 2.42-2.4h8.54c1.78 0 2.42.69 2.42 2.4v1.69" />
          <path data-fill="solid" stroke="none" d="M5.97 15.42h12.06v1.18H5.97Z" />
          <g data-part="top">
            <path data-fill="solid" d="M7.73 12.15V10.6c0-1.58.65-2.2 2.31-2.2h3.92c1.66 0 2.31.62 2.31 2.2v1.55" />
          </g>
          <path data-fill="cutout" d="M8.43 12.15h7.14" />
        </g>
        <path
          data-fill="cutout"
          d="M5.94 16.24c.85.28 1.48 1.24 3.03 1.24 1.22 0 2.2-.66 3.03-1.24.83.58 1.81 1.24 3.03 1.24 1.55 0 2.18-.96 3.03-1.24"
        />
      </g>
      <g data-part="heart">
        <path
          data-fill="always"
          stroke="none"
          d="M12 6.34c-.25 0-1.22-.51-1.96-1.09-.92-.72-1.72-1.4-1.72-2.33C8.32.86 10.9.27 12 2.16c1.1-1.89 3.68-1.3 3.68.76 0 .93-.8 1.61-1.72 2.33-.74.58-1.71 1.09-1.96 1.09Z"
        />
      </g>
    </AnimatedIcon>
  );
}
