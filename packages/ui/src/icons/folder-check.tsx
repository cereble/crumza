import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder check. */
export function FolderCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-check">
      <path
        data-part="sleeve"
        data-fill="solid"
        d="M2.65 9.1C2.65 5.22 3.82 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H16.2C20.12 6.85 21.35 8.08 21.35 12V14.8C21.35 18.9 20.1 20.15 16 20.15H8C3.9 20.15 2.65 18.9 2.65 14.8Z"
      />
      <path
        data-part="first"
        data-fill="cutout"
        d="M8.35 13.57L10.07 15.29Q10.49 15.71 10.8 15.71Q11.11 15.71 11.53 15.29L15.37 11.45"
      />
      <path
        data-part="second"
        data-fill="cutout"
        opacity="0"
        d="M12.22 14.86L13.46 16.1Q13.84 16.48 14.12 16.48Q14.4 16.48 14.78 16.1L18.06 12.82"
      />
    </AnimatedIcon>
  );
}
