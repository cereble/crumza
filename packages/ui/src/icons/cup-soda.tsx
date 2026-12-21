import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cup soda. */
export function CupSodaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda">
      <g data-part="cup">
        <path
          data-fill="solid"
          d="M19.06 7.69L17.81 17.11C17.36 20.48 16.64 21.08 13.23 21.08H10.77C7.36 21.08 6.64 20.48 6.19 17.11L4.94 7.69"
        />
        <path d="M3.51 7.54H20.49" />
      </g>
      <path data-part="straw" d="M11.5 7.4L12.38 4.83C12.84 3.49 13.43 3.08 14.83 3.08H17.06" />
      <path data-part="wave" data-fill="cutout" d="M8.86 11.53C11.27 9.54 12.85 13.15 15.14 10.94" />
      <circle data-part="bubble" data-fill="hole" stroke="none" fill="currentColor" cx="10.12" cy="15.55" r="1.09" />
      <circle data-part="fizz" data-fill="hole" stroke="none" fill="currentColor" cx="13.77" cy="16.93" r=".92" />
    </AnimatedIcon>
  );
}
