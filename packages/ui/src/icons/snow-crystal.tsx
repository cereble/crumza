import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Snow crystal. */
export function SnowCrystalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="snow-crystal">
      <g data-part="crystal">
        <path
          data-fill="solid"
          d="M11.08 8.92Q12 8.39 12.92 8.92L14.21 9.66Q15.13 10.2 15.13 11.26L15.13 12.74Q15.13 13.8 14.21 14.34L12.92 15.08Q12 15.61 11.08 15.08L9.79 14.34Q8.87 13.8 8.87 12.74L8.87 11.26Q8.87 10.2 9.79 9.66Z"
        />
        <path
          data-fill="ink"
          d="M12 8.56V6.09C12 5.54 10.36 4.54 9.02 3.5M12 6.09C12 5.54 13.64 4.54 14.98 3.5M14.98 10.28L17.12 9.04C17.59 8.77 17.64 6.85 17.87 5.17M17.12 9.04C17.59 8.77 19.28 9.69 20.85 10.33M14.98 13.72L17.12 14.96C17.59 15.23 19.28 14.31 20.85 13.67M17.12 14.96C17.59 15.23 17.64 17.15 17.87 18.83M12 15.44V17.91C12 18.46 13.64 19.46 14.98 20.5M12 17.91C12 18.46 10.36 19.46 9.02 20.5M9.02 13.72L6.88 14.96C6.41 15.23 6.36 17.15 6.13 18.83M6.88 14.96C6.41 15.23 4.72 14.31 3.15 13.67M9.02 10.28L6.88 9.04C6.41 8.77 4.72 9.69 3.15 10.33M6.88 9.04C6.41 8.77 6.36 6.85 6.13 5.17"
        />
        <path data-part="vertical" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        <g transform="rotate(60 12 12)">
          <path data-part="northeast" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        </g>
        <g transform="rotate(120 12 12)">
          <path data-part="northwest" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        </g>
        <g transform="rotate(180 12 12)">
          <path data-part="vertical" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        </g>
        <g transform="rotate(240 12 12)">
          <path data-part="northeast" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        </g>
        <g transform="rotate(300 12 12)">
          <path data-part="northwest" data-fill="ink" opacity="0" d="M12 8.66V5.53" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
