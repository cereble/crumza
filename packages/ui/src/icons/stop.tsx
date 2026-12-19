import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stop. */
export function StopIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stop">
      <g data-part="square">
        <path
          data-fill="solid"
          d="M10.32 4.12H13.68C18.42 4.12 19.88 5.58 19.88 10.32V13.68C19.88 18.42 18.42 19.88 13.68 19.88H10.32C5.58 19.88 4.12 18.42 4.12 13.68V10.32C4.12 5.58 5.58 4.12 10.32 4.12Z"
        />
        <g data-part="signal" opacity="0">
          <path data-fill="cutout" d="M12 9.48v5.04" />
          <g data-part="left">
            <path data-fill="cutout" d="M12 14.52v-2.4" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M12 9.48v2.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
