import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paragraph. */
export function ParagraphIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paragraph">
      <g data-part="letter" data-fill="ink">
        <path
          data-fill="solid"
          d="M11.52 4H9.2C5.63 4 4.06 5.49 4.06 8.6S5.63 13.2 9.2 13.2H11.52ZM11.52 4H19.94M11.52 13.2V17.74C11.52 18.85 11.49 19.43 11.26 20"
        />
      </g>
      <path data-part="leg" data-fill="ink" d="M16.78 4V17.74C16.78 18.85 16.81 19.43 17.04 20" />
      <path
        data-part="return"
        opacity="0"
        d="M8.81 17.14C8.81 18.69 8.19 19.2 6.59 19.2H3.3M5.36 17.21L4.03 18.42Q3.24 19.06 3.24 19.2T4.03 19.98L5.36 21.19"
      />
    </AnimatedIcon>
  );
}
