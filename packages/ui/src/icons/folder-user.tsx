import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder user. */
export function FolderUserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-user">
      <path
        data-part="sleeve"
        data-fill="solid"
        d="M2.65 9.1C2.65 5.22 3.82 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H16.2C20.12 6.85 21.35 8.08 21.35 12V14.8C21.35 18.9 20.1 20.15 16 20.15H8C3.9 20.15 2.65 18.9 2.65 14.8Z"
      />
      <path data-part="name" data-fill="cutout" opacity="0" d="M14.9 11.76H18.43" />
      <path data-part="details" data-fill="cutout" opacity="0" d="M14.9 15.23H17.12" />
      <path
        data-part="shoulders"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M8.1 16.98C8.1 15.52 9.56 14.57 12 14.57S15.9 15.52 15.9 16.98Q15.9 17.89 14.8 17.89H9.2Q8.1 17.89 8.1 16.98Z"
      />
      <path
        data-part="head"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 9.44C13.32 9.44 14 10.13 14 11.4S13.32 13.26 12 13.26 10 12.60 10 11.4 10.68 9.44 12 9.44Z"
      />
    </AnimatedIcon>
  );
}
