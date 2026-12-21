import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Launch browser. */
export function LaunchBrowserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="launch-browser">
      <g data-part="browser">
        <path
          data-fill="solid"
          stroke="none"
          d="M2.62 10.43V9.17C2.62 5.55 4.15 4.38 7.94 4.38H10.06L10.8754 4.6199L9.0954 10.6699L8.28 10.43Z"
        />
        <path d="M10.06 4.38H7.94C4.15 4.38 2.62 5.55 2.62 9.17V15.2C2.62 19.18 4.2 20.79 8.3 20.79H14.73C18.91 20.79 20.44 19.21 20.44 15.2V14.79" />
        <path d="M2.62 10.43H8.28" />
        <path data-fill="cutout" d="M5.9 7.42H7.33" />
      </g>
      <path data-part="title" opacity="0" d="M6.72 13.91H8.81" />
      <path data-part="copy" opacity="0" d="M6.72 17.24H15.77" />
      <g data-part="arrow">
        <path data-fill="ink" d="M10.35 13.65L19.15 4.85" />
        <path data-fill="ink" d="M14.47 4.25H17.64C19.2 4.25 19.75 4.8 19.75 6.36V9.53" />
      </g>
    </AnimatedIcon>
  );
}
