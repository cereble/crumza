import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book. */
export function BookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book">
      <g data-part="binding">
        <path d="M4.05 18.46C4.05 20.18 5.24 21.22 7.42 21.22H19.95M18.25 15.87C17.3 17.33 17.3 19.66 18.25 21.17" />
        <path
          data-fill="solid"
          d="M4.05 18.46V7.73C4.05 4.06 5.39 2.78 9.11 2.78H16.46C19.05 2.78 19.95 3.74 19.95 6.32V14.6C19.95 15.44 19.72 15.68 18.9 15.68H7.42C5.24 15.68 4.05 16.73 4.05 18.46Z"
        />
        <path data-part="title" data-fill="cutout" pathLength="1" d="M8.42 6.96H15.58" />
        <path data-part="author" data-fill="cutout" pathLength="1" d="M10.41 10.17H13.59" />
        <g data-part="leaf" opacity="0">
          <path data-fill="paper" stroke="none" d="M6.81 3.63H16.46C18.52 3.63 19.1 4.24 19.1 6.32V14.83H6.81Z" />
          <path
            data-part="ribbon"
            data-fill="solid"
            pathLength="1"
            d="M12.21 3.11V11.47C12.21 12.23 12.27 12.29 12.84 11.84L14.23 10.86L15.62 11.84C16.19 12.29 16.25 12.23 16.25 11.47V3.11"
          />
        </g>
        <path data-part="edge" opacity="0" d="M8.64 3.81V15.53" />
      </g>
    </AnimatedIcon>
  );
}
