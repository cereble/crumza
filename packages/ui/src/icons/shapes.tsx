import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shapes. */
export function ShapesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes">
      <path
        data-part="tile"
        data-fill="solid"
        d="M5.54 13.8H7.76C9.57 13.8 10.2 14.43 10.2 16.24V18.46C10.2 20.27 9.57 20.9 7.76 20.9H5.54C3.73 20.9 3.1 20.27 3.1 18.46V16.24C3.1 14.43 3.73 13.8 5.54 13.8Z"
      />
      <circle data-part="ball" data-fill="solid" cx="17.35" cy="17.35" r="3.66" />
      <path
        data-part="peak"
        data-fill="solid"
        d="M10.54 3.78C11.45 2.21 12.55 2.21 13.46 3.78L16 8.17C16.78 9.55 16.35 10.3 14.73 10.3H9.27C7.65 10.3 7.22 9.55 8 8.17Z"
      />
    </AnimatedIcon>
  );
}

/** Overlap. */
export function ShapesIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes-2">
      <path
        data-part="square"
        data-fill="solid"
        d="M6.79 3.11H8.23C11.38 3.11 12.3 4.03 12.3 7.18V8.62C12.3 11.77 11.38 12.69 8.23 12.69H6.79C3.64 12.69 2.72 11.77 2.72 8.62V7.18C2.72 4.03 3.64 3.11 6.79 3.11Z"
      />
      <path
        data-part="triangle"
        data-fill="solid"
        d="M17.32 2.97C18.03 1.74 18.71 1.74 19.42 2.97L21.42 6.44C21.98 7.41 21.6 8.03 20.48 8.03H16.26C15.14 8.03 14.76 7.41 15.32 6.44Z"
      />
      <circle
        data-part="circle"
        data-fill="knockout"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        cx="13.75"
        cy="15.75"
        r="5.56"
      />
    </AnimatedIcon>
  );
}

/** Shape collection. */
export function ShapesIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes-3">
      <circle data-part="ring" data-fill="solid" cx="6.55" cy="6.55" r="3.2" />
      <path
        data-part="tile"
        data-fill="solid"
        d="M16.62 3.47L18.28 3.47C19.956 3.47 20.53 4.044 20.53 5.72L20.53 7.38C20.53 9.056 19.956 9.63 18.28 9.63L16.62 9.63C14.944 9.63 14.37 9.056 14.37 7.38L14.37 5.72C14.37 4.044 14.944 3.47 16.62 3.47Z"
      />
      <path
        data-part="gem"
        data-fill="solid"
        d="M18.596 14.395L20.505 16.304C21.358 17.158 21.358 17.742 20.505 18.596L18.596 20.505C17.742 21.358 17.158 21.358 16.304 20.505L14.395 18.596C13.542 17.742 13.542 17.158 14.395 16.304L16.304 14.395C17.158 13.542 17.742 13.542 18.596 14.395Z"
      />
      <path
        data-part="peak"
        data-fill="solid"
        d="M5.287 14.7C6.075 13.351 7.025 13.351 7.813 14.7L10.056 18.605C10.749 19.821 10.369 20.477 8.944 20.477H4.156C2.731 20.477 2.351 19.821 3.044 18.605Z"
      />
    </AnimatedIcon>
  );
}
