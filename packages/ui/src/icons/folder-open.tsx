import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder open. */
export function FolderOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-open">
      <path
        data-part="spine"
        data-fill="solid"
        d="M2.64 9.1C2.64 5.22 3.83 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H14.3C17.55 6.85 18.26 7.94 18.26 10.9V14C18.26 16.55 17.18 17.1 15.26 17.1H6.38C3.77 17.1 2.64 15.96 2.64 13.83Z"
      />
      <g data-part="photo" opacity="0">
        <path
          data-fill="paper"
          d="M6.55 10.68V6.26C6.55 3.42 7.46 2.5 10.31 2.5H15.22C18.07 2.5 18.98 3.42 18.98 6.26V9.22Q18.98 10.61 17.12 10.61Z"
        />
        <path
          data-fill="always"
          d="M6.76 10.38L9.24 9Q10 8.3 10.82 9L11.47 9.55L14.55 7.05Q15.48 6.29 16.52 7.16L18.64 9.04V9.88L17.31 10.46H6.76Z"
        />
        <path d="M10.25 5.68h.26" />
      </g>
      <path
        data-part="lip"
        data-fill="knockout"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M8.88 9.95H18.83C21.36 9.95 22.11 11.07 21.33 13.96L20.25 17.23C19.52 19.43 18.54 20.15 16.07 20.15H5.63C3.02 20.15 2.16 18.93 3.14 16.67L4.31 13.44C5.15 11.18 6.14 9.95 8.88 9.95Z"
      />
    </AnimatedIcon>
  );
}
