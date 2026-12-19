import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Run. */
export function RunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="run">
      <g data-part="body">
        <circle data-fill="solid" cx="15.88" cy="3.85" r="1.76" />
        <path data-fill="ink" d="M12.720 7.880L10.500 12.690" />
      </g>
      <path data-part="back-arm" data-fill="ink" d="M12.720 7.880L9.811 6.523Q9.204 6.240 8.722 6.706L6.578 8.776" />
      <path data-part="lead-thigh" data-fill="ink" d="M10.500 12.690L14.613 14.252" />
      <path data-part="lead-shin" data-fill="ink" d="M14.613 14.252L14.797 18.649" />
      <path
        data-part="front-arm"
        data-fill="ink"
        d="M12.720 7.880L15.317 9.767Q15.859 10.161 16.480 9.910L19.243 8.793"
      />
      <path data-part="trail-thigh" data-fill="ink" d="M10.500 12.690L7.550 15.955" />
      <path data-part="trail-shin" data-fill="ink" d="M7.550 15.955L3.179 15.449" />
    </AnimatedIcon>
  );
}
