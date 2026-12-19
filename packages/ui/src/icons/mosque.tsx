import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mosque. */
export function MosqueIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mosque">
      <path
        data-part="moon"
        data-fill="always"
        stroke="none"
        d="M12.01 12.07C10.97 13.84 12.41 15.07 14.09 14.02Q14.63 13.69 14.5 14.34C14.22 15.72 13.38 16.42 12 16.42C10.42 16.42 9.52 15.58 9.52 14C9.52 12.75 10.32 11.87 11.61 11.58Q12.44 11.39 12.01 12.07Z"
      />
      <path d="M3.06 20.48V9.22M20.94 20.48V9.22" />
      <g data-part="west">
        <path
          data-fill="always"
          stroke="none"
          d="M3.06 5.88c-.53 0-1.52 1.62-1.52 2.81 0 .68.3 1.14.71 1.52h1.62c.41-.38.71-.84.71-1.52 0-1.19-.99-2.81-1.52-2.81Z"
        />
        <path d="M2.1 10.56h1.92" />
      </g>
      <g data-part="east">
        <path
          data-fill="always"
          stroke="none"
          d="M20.94 5.88c-.53 0-1.52 1.62-1.52 2.81 0 .68.3 1.14.71 1.52h1.62c.41-.38.71-.84.71-1.52 0-1.19-.99-2.81-1.52-2.81Z"
        />
        <path d="M19.98 10.56h1.92" />
      </g>
      <path
        data-fill="paper"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        stroke="none"
        d="M5.14 17V12.94C5.14 9.03 8.78 8.03 10.78 6.41Q12 5.45 13.22 6.41C15.22 8.03 18.86 9.03 18.86 12.94V17Z"
      />
      <path
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M6.94 20.48V13.03C5.81 10.19 9.97 9.54 11.61 7.6Q12 7.1 12.39 7.6C14.03 9.54 18.19 10.19 17.06 13.03V20.48Z"
      />
      <path d="M6.94 13.03H17.06" />
      <path data-fill="cutout" d="M8.54 13.03H15.46" />
      <path
        data-fill="hole"
        d="M10.09 20.48V18.37C10.09 17.06 10.67 16.69 11.69 16.03Q12 15.82 12.31 16.03C13.33 16.69 13.91 17.06 13.91 18.37V20.48"
      />
      <path d="M2.13 20.48H21.87" />
    </AnimatedIcon>
  );
}
