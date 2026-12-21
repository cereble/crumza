import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Round window. */
export function RoundWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="round-window">
      <path
        data-part="house"
        data-fill="solid"
        d="M2.96 12.05C2.96 9.77 3.54 8.9 5.58 7.26L8.43 4.98C9.94 3.77 10.76 3.28 12 3.28C13.24 3.28 14.06 3.77 15.57 4.98L18.42 7.26C20.46 8.9 21.04 9.77 21.04 12.05V15.03C21.04 19.18 19.42 20.55 15.27 20.55H8.73C4.58 20.55 2.96 19.18 2.96 15.03Z"
      />
      <g data-part="pendulum">
        <circle data-fill="hole" cx="12" cy="13.9" r="2.66" />
        <path data-part="arm" data-fill="cutout" opacity="0" d="M12 7.69V11.24" />
      </g>
    </AnimatedIcon>
  );
}
