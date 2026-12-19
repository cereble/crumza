import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder x. */
export function FolderXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-x">
      <path
        data-part="sleeve"
        data-fill="solid"
        d="M2.65 9.1C2.65 5.22 3.82 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H16.2C20.12 6.85 21.35 8.08 21.35 12V14.8C21.35 18.9 20.1 20.15 16 20.15H8C3.9 20.15 2.65 18.9 2.65 14.8Z"
      />
      <path data-part="lid" data-fill="cutout" d="M9.8 11.34 14.2 15.74" />
      <path data-part="left" data-fill="cutout" d="M9.8 15.74 12 13.54" />
      <path data-part="right" data-fill="cutout" d="M12 13.54 14.2 11.34" />
      <path
        data-part="base"
        data-fill="cutout"
        opacity="0"
        d="M9.48 14.11C9.62 16.3 10.04 16.72 12 16.72S14.38 16.3 14.52 14.11"
      />
      <path data-part="handle" data-fill="cutout" opacity="0" d="M8.05 11.48H9.22M14.78 11.48H15.95M11.1 10.43H12.9" />
    </AnimatedIcon>
  );
}
