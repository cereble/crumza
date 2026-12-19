import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message check. */
export function MessageCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-check">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M12 2.9C4.98 2.9 2.48 5 2.48 10.99 2.48 14.03 3.14 16 5.32 17.43 6.29 18.07 5.7 19.14 5.48 20.24 5.31 21.07 5.82 21.5 6.67 21.25 9.25 20.48 9.93 19.09 12.5 19.09 19.1 19.09 21.52 16.87 21.52 10.99 21.52 5 19.02 2.9 12 2.9Z"
        />
        <g data-part="check">
          <path
            data-fill="cutout"
            d="M8.05 11.44Q8.95 12.24 9.83 13.22C10.47 13.94 10.88 13.99 11.49 13.26Q13.94 10.39 15.95 8.42"
          />
        </g>
        <g data-part="receipt" opacity="0">
          <path data-fill="cutout" d="M12.96 13.02C13.53 13.86 13.88 13.93 14.46 13.2Q16.51 10.63 18.34 8.56" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
