import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trash, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash">
      <g data-part="bit-1">
        <path data-fill="solid" d="M10.2 9.2l1.2.9-.5 1.4-1.4-.2z" />
      </g>
      <g data-part="bit-2">
        <path data-fill="solid" d="M13.6 9.6l1 .4-.2 1.2-1.1-.3z" />
      </g>
      <g data-part="lid">
        <path d="M4.5 6.5h15" />
        <path data-fill="solid" d="M9.5 6.5V5a1.25 1.25 0 0 1 1.25-1.25h2.5A1.25 1.25 0 0 1 14.5 5v1.5" />
      </g>
      <g data-part="can">
        <path data-fill="solid" d="M6.25 6.5l.75 11.6a2.5 2.5 0 0 0 2.5 2.4h5a2.5 2.5 0 0 0 2.5-2.4l.75-11.6" />
        <path data-fill="cutout" d="M10 10.5V16M14 10.5V16" />
      </g>
    </AnimatedIcon>
  );
}

/** Trash 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrashIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash-2">
      <g data-part="puff">
        <path d="M10.71 5.47L9.04 3.48" />
        <path d="M12 5L12 2.4" />
        <path d="M13.29 5.47L14.96 3.48" />
      </g>
      <g data-part="bin">
        <path data-fill="solid" d="M5 7.5h14l-1.5 11.2a2 2 0 0 1-2 1.8h-7a2 2 0 0 1-2-1.8z" />
        <path data-fill="cutout" d="M9.5 11v6M12 11v6M14.5 11v6" />
        <g data-part="rim">
          <path d="M3.5 7.5h17" />
        </g>
      </g>
      <g data-part="ball">
        <circle data-fill="solid" cx="18" cy="4.5" r="1.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Trash 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrashIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash-3">
      <g data-part="dust">
        <path d="M5.5 21l-2.4.9M18.5 21l2.4.9" />
      </g>
      <g data-part="jump">
        <g data-part="can">
          <path data-fill="solid" d="M6 8.5h12V18a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18z" />
          <g data-part="cross">
            <path data-fill="cutout" d="M10 12.3l4 4M14 12.3l-4 4" />
          </g>
        </g>
      </g>
      <g data-part="lid">
        <path d="M4.5 5.5h15" />
        <path data-fill="solid" d="M9.8 5.5V4.2A1.2 1.2 0 0 1 11 3h2a1.2 1.2 0 0 1 1.2 1.2v1.3" />
      </g>
    </AnimatedIcon>
  );
}
