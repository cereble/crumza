import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wind. */
export function WindIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind">
      <path
        data-part="gust"
        data-fill="ink"
        d="M3.6 8H9.6C11.38 8 12.35 7.04 12.35 5.3C12.35 3.56 11.38 2.6 9.6 2.6C8.46 2.6 7.69 3.02 7.2 3.8"
      />
      <path
        data-part="breeze"
        data-fill="ink"
        d="M5.6 12H17C19 12 20.05 10.94 20.05 8.95C20.05 7.1 19.24 6.08 17.92 5.86"
      />
      <path
        data-part="eddy"
        data-fill="ink"
        d="M3.6 16H12.8C14.69 16 15.65 16.96 15.65 18.7C15.65 20.44 14.69 21.4 12.8 21.4C11.6 21.4 10.77 20.98 10.3 20.2"
      />
    </AnimatedIcon>
  );
}

/** Breeze. */
export function WindIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind-2">
      <path
        data-part="current"
        data-fill="ink"
        d="M4.35 10.36H11.26C14.31 10.36 15.64 9.17 15.64 6.58C15.64 4.06 14.42 2.99 11.95 2.99C10.12 2.99 8.95 3.83 8.95 5.47C8.95 5.99 9.11 6.41 9.43 6.77"
      />
      <path data-part="wake" data-fill="ink" d="M3.87 15.41C5.66 15.41 7.54 14.91 9.13 14.91" />
      <g data-part="blade">
        <path d="M15.94 17.59Q14.54 19.1 12.92 20.54" />
        <path
          data-fill="solid"
          d="M13.71 18.86C13.71 14.79 15.89 12.79 20.35 12.79Q21.33 12.79 21.33 13.81C21.33 17.65 19.28 19.81 14.75 19.81Q13.71 19.81 13.71 18.86Z"
        />
        <path data-fill="cutout" d="M15.71 17.84Q16.96 16.53 18.17 15.97" />
      </g>
    </AnimatedIcon>
  );
}

/** Windsock. */
export function WindIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind-3">
      <path d="M3.84 8.08V21.48M2.02 21.48H5.92" />
      <g data-part="tail">
        <path
          data-fill="solid"
          d="M17.915 8.756L20.405 9.972C21.548 10.537 21.755 11.152 21.323 12.765C20.891 14.378 20.404 14.806 19.131 14.724L16.367 14.532"
        />
      </g>
      <g data-part="cloth">
        <path data-fill="solid" d="M13.803 6.753L17.915 8.756L16.367 14.532L11.805 14.21" />
        <path data-fill="cutout" d="M17.596 9.944L16.685 13.344" />
      </g>
      <g data-part="collar">
        <path d="M3.84 8.08L8.438 9.312" />
        <path
          data-fill="solid"
          d="M9.054 7.013Q9.667 4.724 11.642 5.698L13.803 6.753L11.805 14.21L9.406 14.044Q7.208 13.9 7.822 11.611Z"
        />
        <path data-fill="cutout" d="M13.464 8.019L12.144 12.945" />
      </g>
    </AnimatedIcon>
  );
}
