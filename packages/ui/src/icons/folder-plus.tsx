import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder plus. */
export function FolderPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-plus">
      <path
        data-part="sleeve"
        data-fill="solid"
        d="M2.65 9.1C2.65 5.22 3.82 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H16.2C20.12 6.85 21.35 8.08 21.35 12V14.8C21.35 18.9 20.1 20.15 16 20.15H8C3.9 20.15 2.65 18.9 2.65 14.8Z"
      />
      <path data-part="heel" data-fill="cutout" d="M8.9 13.54H10.73C11.7 13.54 12 13.24 12 12.27" />
      <path data-part="tip" data-fill="cutout" d="M12.05 13.54H15.1" />
      <path data-part="stem" data-fill="cutout" d="M12 10.44V16.64" />
    </AnimatedIcon>
  );
}
