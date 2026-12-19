import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud snow. */
export function CloudSnowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow">
      <path
        data-part="canopy"
        data-fill="solid"
        d="M8.05 12.51C4.98 12.51 3.43 11.34 3.43 9.1C3.43 7.08 4.53 5.96 6.47 5.72C7.65 5.57 7.79 5.51 8.45 4.6C9.34 3.37 10.46 2.92 12.49 2.92C14.79 2.92 16.04 3.68 16.86 5.51C17.25 6.37 17.43 6.51 18.36 6.76C19.95 7.18 20.57 8.01 20.57 9.52C20.57 11.61 19.26 12.51 16.2 12.51Z"
      />
      <path data-part="star" d="M12 15.88V21.48M9.575 17.28L14.425 20.08M9.575 20.08L14.425 17.28" />
      <circle data-part="west" data-fill="always" stroke="none" cx="4.68" cy="17.38" r="1.21" />
      <circle data-part="east" data-fill="always" stroke="none" cx="19.32" cy="17.38" r="1.21" />
    </AnimatedIcon>
  );
}

/** Snow showers. */
export function CloudSnowIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow-2">
      <path
        data-part="bank"
        data-fill="solid"
        d="M8.01 10.78C5.11 10.78 3.85 9.97 3.85 7.93C3.85 6.4 4.59 5.59 5.96 5.23C6.46 5.1 6.82 4.75 7.13 4.35C8.03 3.18 9.18 2.72 11.13 2.72C13.17 2.72 14.18 3.35 14.92 4.51C15.29 5.09 16.06 5.22 16.72 5.22C19.09 5.22 20.15 6.08 20.15 7.99C20.15 9.98 19.06 10.78 16.25 10.78Z"
      />
      <circle data-part="near" data-fill="always" stroke="none" cx="6.31" cy="15.72" r="1.29" />
      <circle data-part="middle" data-fill="always" stroke="none" cx="12" cy="16.69" r="1.29" />
      <circle data-part="far" data-fill="always" stroke="none" cx="17.69" cy="14.47" r="1.29" />
      <path
        data-part="powder"
        d="M3.42 21.81C4.89 20.96 6.42 20.54 8.05 20.54C11.33 20.54 12.32 21.82 15.14 21.82C17.33 21.82 18.59 21.38 20.58 20.66"
      />
    </AnimatedIcon>
  );
}

/** Snow crystal. */
export function CloudSnowIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow-3">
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
