import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Edit square. */
export function EditSquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-square">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M10.84 4.06H9.39C5.09 4.06 3.36 5.79 3.36 10.09V14.53C3.36 18.83 5.09 20.56 9.39 20.56H13.83C18.13 20.56 19.86 18.83 19.86 14.53V13.51"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M10.84 3.21Q11.93 3.21 12.73 4.06L19.91 11.62Q20.71 12.47 20.71 13.51L18.9 14.01L10.1 5.14Z"
        />
        <g data-part="ink" opacity="0">
          <path data-fill="cutout" d="M7.56 13.66L8.72 14.82" />
          <g data-part="tail">
            <path data-fill="cutout" d="M8.72 14.82L9.93 16.03L13.55 12.41" />
          </g>
        </g>
        <g data-part="pen">
          <path
            data-fill="knockout"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M10.43 12.84Q10.13 12.54 10.33 11.77L11.12 9.51Q11.19 9.04 11.84 8.39L15.15 5.08C16.43 3.8 17.39 3.72 18.47 4.8C19.55 5.88 19.47 6.84 18.19 8.12L14.88 11.43Q14.23 12.08 13.76 12.15L11.5 12.94Q10.73 13.14 10.43 12.84Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
