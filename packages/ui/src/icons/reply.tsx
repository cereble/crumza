import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Reply. */
export function ReplyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="reply">
      <path
        data-part="arrow"
        data-fill="solid"
        d="M10.7 7.65C10.7 8.17 10.94 8.33 11.53 8.35C17.5 8.55 20.19 11.45 20.57 17.7C20.63 18.76 20.14 18.98 19.39 18.24C17.16 15.85 14.87 14.57 11.53 14.65C10.94 14.66 10.7 14.83 10.7 15.35V17.42C10.7 19.15 10 19.46 8.81 18.25L4.27 13.63C2.63 11.96 2.63 11.04 4.27 9.37L8.81 4.75C10 3.54 10.7 3.85 10.7 5.58Z"
      />
    </AnimatedIcon>
  );
}
