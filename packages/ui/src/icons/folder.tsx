import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Folder, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FolderIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder">
      <g data-part="paper">
        <path d="M8 12V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v7" />
        <path d="M10.5 7h3M10.5 9.5h3" />
      </g>
      <g data-part="folder">
        <path
          data-fill="solid"
          d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.2h7.4a2.5 2.5 0 0 1 2.5 2.5v7.8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"
        />
        <g data-part="flap">
          <path data-fill="cutout" d="M3 11h18" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Folder 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FolderIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="folder-2">
      <g data-part="folder">
        <g data-part="back">
          <path data-fill="solid" d="M3.2 16.5v-10a2 2 0 0 1 2-2h3.3l2.1 2.3h6.9a2 2 0 0 1 2 2v2" />
        </g>
        <g data-part="doc-1">
          <rect x="9" y="3" width="6" height="7" rx="1.2" />
          <path d="M11 6h2" />
        </g>
        <g data-part="doc-2">
          <rect x="9" y="3" width="6" height="7" rx="1.2" />
          <path d="M11 6h2" />
        </g>
        <g data-part="front">
          <path
            data-fill="knockout"
            d="M5.6 12.1a1.8 1.8 0 0 1 1.7-1.3h13a1.4 1.4 0 0 1 1.3 1.9l-1.9 5.7a1.6 1.6 0 0 1-1.5 1.1H4.6a1.4 1.4 0 0 1-1.3-1.9z"
          />
        </g>
      </g>
      <g data-part="burp">
        <path d="M19.5 2.2v2.6M18.2 3.5h2.6" />
      </g>
    </AnimatedIcon>
  );
}
