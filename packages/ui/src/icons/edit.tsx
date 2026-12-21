import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Edit. */
export function EditIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit">
      <path data-fill="ink" d="M3.85 20.5h6.02" />
      <g data-part="line">
        <path data-fill="ink" d="M14.13 20.5h6.02" />
      </g>
      <g data-part="lift">
        <g data-part="pen">
          <path
            data-fill="solid"
            d="M5.98 15.47Q5.63 15.12 5.82 14.18L6.58 11.22Q6.79 10.52 7.39 9.91L12.63 4.68C14.45 2.86 15.78 2.76 17.24 4.21C18.69 5.67 18.59 7 16.77 8.82L11.54 14.06Q10.93 14.66 10.23 14.87L7.27 15.63Q6.33 15.82 5.98 15.47Z"
          />
          <path data-fill="cutout" d="M12.48 6.03L15.42 8.97" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
