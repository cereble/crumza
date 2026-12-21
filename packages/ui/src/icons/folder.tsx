import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder. */
export function FolderIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder">
      <g data-part="folder">
        <path
          data-fill="solid"
          d="M2.65 9.1C2.65 5.22 3.82 4.05 7.3 4.05H8.1C11.02 4.05 10.72 6.85 13.66 6.85H16.2C20.12 6.85 21.35 8.08 21.35 12V14.8C21.35 18.9 20.1 20.15 16 20.15H8C3.9 20.15 2.65 18.9 2.65 14.8Z"
        />
        <g data-part="invoice" opacity="0">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M7.54 2.26H10.6C12.569 2.26 13.14 2.832 13.14 4.8V10.68H5V4.8C5 2.832 5.572 2.26 7.54 2.26Z"
          />
          <path d="M7.82 5.96h2.5" />
        </g>
        <g data-part="note" opacity="0">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M13.4 2.26H16.46C18.428 2.26 19 2.832 19 4.8V10.68H10.86V4.8C10.86 2.832 11.432 2.26 13.4 2.26Z"
          />
          <path d="M13.68 5.96h2.5" />
        </g>
        <path
          data-fill="solid"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.5 10.25H20.5V14.65C20.39 17.68 19.45 18.85 16.35 18.85H7.65C4.55 18.85 3.61 17.68 3.5 14.65Z"
        />
        <path data-part="seam" data-fill="cutout" opacity="0" d="M10.9 10.25H19.45" />
        <path d="M3.45 10.25H4.55" />
        <path data-fill="cutout" d="M4.55 10.25H11.1" />
      </g>
    </AnimatedIcon>
  );
}
