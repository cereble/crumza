import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Picture in picture. */
export function PictureInPictureIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="picture-in-picture">
      <path
        data-fill="solid"
        d="M7.35 4.05H16.65C20.44 4.05 21.75 5.36 21.75 9.15V14.85C21.75 18.64 20.44 19.95 16.65 19.95H7.35C3.56 19.95 2.25 18.64 2.25 14.85V9.15C2.25 5.36 3.56 4.05 7.35 4.05Z"
      />
      <path
        data-part="inset"
        data-fill="hole"
        d="M13.08 11.25H16.2C17.635 11.25 18.14 11.755 18.14 13.19V14.17C18.14 15.605 17.635 16.11 16.2 16.11H13.08C11.645 16.11 11.14 15.605 11.14 14.17V13.19C11.14 11.755 11.645 11.25 13.08 11.25Z"
      />
    </AnimatedIcon>
  );
}
