import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Easel. */
export function EaselIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="easel">
      <path data-fill="ink" d="M8.36 14.01L5.3 21.45M15.64 14.01L18.7 21.45M12 14V19.19" />
      <g data-part="slide">
        <path
          data-fill="surface"
          d="M6.93 2.56H17.07C19.98 2.56 21.01 3.59 21.01 6.5V11.56C21.01 14.47 19.98 15.5 17.07 15.5H6.93C4.02 15.5 2.99 14.47 2.99 11.56V6.5C2.99 3.59 4.02 2.56 6.93 2.56Z"
        />
        <g data-part="short">
          <path data-fill="cutout" d="M8.63 11.83V9.89" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" d="M12 11.83V8.09" />
        </g>
        <g data-part="long">
          <path data-fill="cutout" d="M15.37 11.83V6.17" />
        </g>
        <g data-part="first" opacity="0">
          <path data-fill="cutout" d="M7.11 5.63h.14" />
        </g>
        <g data-part="second" opacity="0">
          <path data-fill="cutout" d="M7.11 9h.14" />
        </g>
        <g data-part="third" opacity="0">
          <path data-fill="cutout" d="M7.11 12.37h.14" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
