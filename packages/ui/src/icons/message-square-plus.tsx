import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message square plus 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MessageSquarePlusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-square-plus-3">
      <g data-part="burst">
        <path d="M21.19 15.81L22.18 14.82" />
        <path d="M21.19 21.19L22.18 22.18" />
        <path d="M15.81 21.19L14.82 22.18" />
        <path d="M15.81 15.81L14.82 14.82" />
      </g>
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M13.5 18H8l-4.2 3.3a.5.5 0 0 1-.8-.4V6a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 6v6.5"
        />
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M7 8.5h10" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M7 12.5h5" />
      </g>
      <g data-part="plus">
        <path d="M18.5 15.5v6M15.5 18.5h6" />
      </g>
    </AnimatedIcon>
  );
}
