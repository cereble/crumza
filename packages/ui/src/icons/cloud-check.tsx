import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud check. */
export function CloudCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-check">
      <path
        data-part="puff"
        data-fill="solid"
        d="M8.37 19.36C4.71 19.36 2.86 17.65 2.86 14.55C2.86 12.53 3.73 10.98 5.53 10.24C6.28 9.93 6.49 9.68 6.74 8.9C7.64 6.09 9.49 4.61 12.49 4.61C15.65 4.61 17.72 6.52 18.32 9.32C18.48 10.06 18.65 10.34 19.26 10.74C20.58 11.61 21.14 12.82 21.14 14.74C21.14 17.8 19.32 19.36 15.88 19.36Z"
      />
      <path data-part="rise" data-fill="cutout" d="M11 15.15L15.52 10.63" />
      <path data-part="fold" data-fill="cutout" d="M11 15.15C10.41 14.41 9.26 13.26 8.52 12.67" />
      <path data-part="wing" data-fill="cutout" opacity="0" d="M11 15.15C10.26 15.74 9.11 16.89 8.52 17.63" />
    </AnimatedIcon>
  );
}
