import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Edit off. */
export function EditOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-off">
      <g data-part="nib">
        <path
          data-fill="solid"
          d="M7.284 12.304L5.254 14.333C4.717 14.871 4.526 15.161 4.342 15.91L3.522 19.191Q3.246 20.301 3.472 20.528T4.809 20.478L8.09 19.658C8.839 19.474 9.129 19.283 9.667 18.746L11.696 16.716"
        />
        <path data-fill="solid" stroke="none" d="M6.965 12.622L7.885 11.703L12.297 16.115L11.378 17.035Z" />
      </g>
      <g data-part="cap">
        <path
          data-fill="solid"
          d="M12.304 7.284L15.684 3.904C17.19 2.397 18.194 2.383 19.905 4.095S21.603 6.81 20.096 8.316L16.716 11.696"
        />
        <path data-fill="solid" stroke="none" d="M12.622 6.965L11.703 7.885L16.115 12.297L17.035 11.378Z" />
        <path
          data-fill="cutout"
          strokeLinecap="butt"
          d="M15.182 4.392C16.08 5.29 15.854 5.601 17.127 6.873S18.71 7.92 19.608 8.818"
        />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M15.352 4.561L14.065 3.274M19.439 8.648L20.726 9.935"
        />
      </g>
      <path data-part="strike" data-fill="ink" d="M4.15 4.15L19.85 19.85" />
    </AnimatedIcon>
  );
}
