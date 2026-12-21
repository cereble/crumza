import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Orbiting planet. */
export function OrbitingPlanetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="orbiting-planet">
      <g data-part="planet">
        <circle data-fill="solid" cx="12" cy="12" r="5.95" />
        <path d="M15.684 7.242C18.301 6.088 19.780 7.090 20.358 8.452C20.968 9.888 19.517 11.232 17.825 12.159M6.019 11.345C3.370 12.426 3.064 14.185 3.642 15.548C4.251 16.984 6.225 16.874 8.068 16.300M7.626 16.365A9.08 2.98 -23 0 0 18.178 11.886" />
        <path data-fill="cutout" d="M8.410 16.236A9.08 2.98 -23 0 0 17.541 12.360" />
        <path
          data-fill="hole"
          stroke="none"
          d="M16.636 11.942Q17.155 11.604 17.483 11.353C18.585 10.519 19.322 12.434 20.225 11.468Q20.415 11.274 20.643 11.069Q19.881 12.652 18.481 14.062C18.977 12.493 18.545 12.677 17.710 13.270L16.968 12.955ZM8.738 15.294Q8.134 15.433 7.726 15.495C6.361 15.708 7.226 17.568 5.904 17.547Q5.632 17.549 5.326 17.571Q6.994 18.123 8.981 18.094C7.508 17.361 7.940 17.178 8.947 16.990L9.236 16.237Z"
        />
      </g>
      <circle data-part="moon" data-fill="always" cx="12" cy="2.4" stroke="none" r="1.3" />
    </AnimatedIcon>
  );
}
