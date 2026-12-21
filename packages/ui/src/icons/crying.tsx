import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crying. */
export function CryingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crying">
      <path
        data-part="head"
        data-fill="solid"
        d="M12 2.72C18.6 2.72 21.28 5.4 21.28 12S18.6 21.28 12 21.28S2.72 18.6 2.72 12S5.4 2.72 12 2.72Z"
      />
      <path data-part="left" data-fill="cutout" d="M8.21 7.68V9.25" />
      <path data-part="right" data-fill="cutout" d="M14.94 7.68V9.25" />
      <path data-part="mouth" data-fill="cutout" d="M8.31 16.36C9.32 14.58 11.71 14.58 12.72 16.36" />
      <path
        data-part="tear"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M16.58 11.46C16.75 11.46 16.9 11.71 17.12 12.05C17.54 12.69 17.88 13.21 17.88 13.76C17.88 14.54 17.38 15.04 16.58 15.04C15.78 15.04 15.28 14.54 15.28 13.76C15.28 13.21 15.62 12.69 16.04 12.05C16.26 11.71 16.41 11.46 16.58 11.46Z"
      />
    </AnimatedIcon>
  );
}
