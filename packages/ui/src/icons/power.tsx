import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Power. */
export function PowerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="power">
      <g data-part="rails" opacity="0">
        <path data-fill="ink" d="M11 4.18H13M11 20.98H13" />
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M7.182 5.6991A8.4 8.4 0 0 0 5.1191 17.398A8.4 8.4 0 0 0 16.818 19.4609" />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M16.818 5.6991A8.4 8.4 0 0 1 18.8809 17.398A8.4 8.4 0 0 1 7.182 19.4609" />
      </g>
      <g data-part="switch">
        <g data-part="pin">
          <path data-fill="ink" d="M12 3.1V11.7" />
        </g>
        <g data-part="knob">
          <path data-fill="ink" d="M12 3.1v.01" />
        </g>
        <g data-part="foot">
          <path data-fill="ink" d="M12 11.7v-.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
