import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file">
      <g data-part="page">
        <path data-fill="solid" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <g data-part="fold">
          <path data-fill="cutout" d="M14 2v6h6" />
        </g>
        <path data-fill="cutout" data-part="line-1" pathLength="1" d="M8 13h8" />
        <path data-fill="cutout" data-part="line-2" pathLength="1" d="M8 17h5" />
      </g>
    </AnimatedIcon>
  );
}

/** File 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FileIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-2">
      <g data-part="page">
        <path data-fill="solid" d="M6 2h12a2 2 0 0 1 2 2v11.5L13.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        <path data-fill="cutout" data-part="line-1" pathLength="1" d="M8 7h8" />
        <path data-fill="cutout" data-part="line-2" pathLength="1" d="M8 11h8" />
        <path data-fill="cutout" data-part="line-3" pathLength="1" d="M8 15h3" />
        <g data-part="ear">
          <path data-fill="knockout" d="M20 15.5h-4.5a2 2 0 0 0-2 2V22" />
        </g>
      </g>
      <g data-part="sparks">
        <path d="M20.88 20.76L22.65 20.44" />
        <path d="M20.65 21.8L22.12 22.84" />
        <path d="M19.74 22.38L20.06 24.15" />
      </g>
    </AnimatedIcon>
  );
}
