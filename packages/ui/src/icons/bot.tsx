import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bot. */
export function BotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot">
      <g data-part="aerial">
        <path d="M12 7.98V3.38" />
        <circle data-fill="always" cx="12" cy="3.38" r="0.87" />
      </g>
      <g data-part="face">
        <path
          data-fill="always"
          d="M4.38 11.96H4.14C2.83 11.96 2.36 12.43 2.36 13.74V14.98C2.36 16.29 2.83 16.76 4.14 16.76H4.38ZM19.62 11.96H19.86C21.17 11.96 21.64 12.43 21.64 13.74V14.98C21.64 16.29 21.17 16.76 19.86 16.76H19.62Z"
        />
        <path
          data-fill="solid"
          d="M9.39 7.98H14.61C18.24 7.98 19.48 9.22 19.48 12.85V15.87C19.48 19.5 18.24 20.74 14.61 20.74H9.39C5.76 20.74 4.52 19.5 4.52 15.87V12.85C4.52 9.22 5.76 7.98 9.39 7.98Z"
        />
      </g>
      <path data-part="look" data-fill="cutout" d="M9.38 13.05V15.55" />
      <path data-part="wink" data-fill="cutout" d="M14.62 13.05V15.55" />
    </AnimatedIcon>
  );
}
