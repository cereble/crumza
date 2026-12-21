import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Holiday tree. */
export function HolidayTreeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="holiday-tree">
      <g data-part="pine">
        <path d="M12 19.37V21.88" />
        <path
          data-fill="solid"
          d="M12 8.64C12.91 8.64 13.48 9.16 14.69 10.17L17.21 12.27C18.94 13.71 18.32 14.25 16.47 14.25H16.21L18.64 16.79C20.32 18.34 19.76 19.37 17.4 19.37H6.6C4.24 19.37 3.68 18.34 5.36 16.79L7.79 14.25H7.53C5.68 14.25 5.06 13.71 6.79 12.27L9.31 10.17C10.52 9.16 11.09 8.64 12 8.64Z"
        />
        <path
          data-part="lights"
          pathLength="1"
          data-fill="cutout"
          strokeDasharray=".002 .3313333"
          strokeDashoffset=".001"
          d="M12 12.33Q13.61 14.54 14.44 16.56Q12 16.99 9.56 16.56Q10.39 14.54 12 12.33Z"
        />
        <path
          data-part="star"
          data-fill="always"
          d="M12 2.25C12.33 3.39 12.89 3.85 14.09 4.08C12.89 4.31 12.33 4.77 12 5.91C11.67 4.77 11.11 4.31 9.91 4.08C11.11 3.85 11.67 3.39 12 2.25Z"
        />
      </g>
      <path
        data-part="right"
        opacity="0"
        data-fill="always"
        d="M19.32 4.91q.1 1.3 1.51 1.45q-1.41 .15-1.51 1.45q-.1-1.3-1.51-1.45q1.41-.15 1.51-1.45Z"
      />
      <path
        data-part="left"
        opacity="0"
        data-fill="always"
        d="M4.68 4.91q.1 1.3 1.51 1.45q-1.41 .15-1.51 1.45q-.1-1.3-1.51-1.45q1.41-.15 1.51-1.45Z"
      />
    </AnimatedIcon>
  );
}
