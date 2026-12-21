import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brushstroke. */
export function BrushstrokeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brushstroke">
      <g data-part="flat">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.25 7.91V4.8C12.25 3.05 12.86 2.51 14.42 2.51S16.59 3.05 16.59 4.8V7.91H17.32C19.95 7.91 20.7 8.8 20.7 11.15V13.32C20.7 15.92 19.93 16.71 17.32 16.71H11.52C8.91 16.71 8.14 15.92 8.14 13.32V11.15C8.14 8.8 8.89 7.91 11.52 7.91Z"
        />
        <path
          data-fill="cutout"
          d="M8.14 11.15C10.42 11.36 18.42 11.36 20.7 11.15M12.32 14.25V16.71M16.52 14.68V16.71"
        />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M6.92 11.038L8.5 11.183M20.3 11.187L21.91 11.039M12.32 16.2V17.69M16.52 16.2V17.69"
        />
      </g>
      <path data-part="ribbon" data-fill="ink" d="M3.25 20.6C7.68 17.49 10.75 23.6 15.4 20.32" />
    </AnimatedIcon>
  );
}
