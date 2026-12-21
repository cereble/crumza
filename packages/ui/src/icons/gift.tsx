import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gift. */
export function GiftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift">
      <path
        data-part="heart"
        opacity="0"
        data-fill="solid"
        d="M12 14.18C10.56 12.61 8.64 13.16 8.64 15.25C8.64 16.74 9.88 17.97 11.45 19.01Q12 19.39 12.55 19.01C14.12 17.97 15.36 16.74 15.36 15.25C15.36 13.16 13.44 12.61 12 14.18Z"
      />
      <g data-part="base">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M4.65 12.2H19.35V15.72C19.35 19.83 18.17 21.01 14.06 21.01H9.94C5.83 21.01 4.65 19.83 4.65 15.72Z"
        />
        <path data-part="band" data-fill="cutout" d="M12 13.28V20.02" />
      </g>
      <g data-part="lid">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M1.37 9.95C1.37 7.16 2.63 5.82 5.42 5.82H18.58C21.37 5.82 22.65 7.16 22.65 9.95S21.37 14.08 18.58 14.08H5.42C2.63 14.08 1.37 12.74 1.37 9.95Z"
        />
        <path
          data-part="left-loop"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12 7.72C11.03 4.75 9.68 3.37 7.84 3.37C6.49 3.37 5.82 4.05 5.82 5.12C5.82 7.34 8.09 7.72 12 7.72Z"
        />
        <path
          data-part="right-loop"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12 7.72C12.97 4.75 14.32 3.37 16.16 3.37C17.51 3.37 18.18 4.05 18.18 5.12C18.18 7.34 15.91 7.72 12 7.72Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.13 9.95C3.13 8.22 3.69 7.7 5.42 7.7H18.58C20.31 7.7 20.87 8.22 20.87 9.95S20.31 12.2 18.58 12.2H5.42C3.69 12.2 3.13 11.68 3.13 9.95Z"
        />
        <path data-fill="cutout" d="M12 8.57V11.33" />
      </g>
    </AnimatedIcon>
  );
}
