import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Coffee. */
export function CoffeeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee">
      <path
        data-part="drop"
        opacity="0"
        fill="currentColor"
        stroke="none"
        d="M9.7 2.08C10.12 2.08 11.86 4.02 11.86 5.02C11.86 7.62 7.54 7.62 7.54 5.02C7.54 4.02 9.28 2.08 9.7 2.08Z"
      />
      <g data-part="cup">
        <path data-fill="ink" d="M15.7 11H17.85C20.24 11 21.45 11.89 21.45 13.75C21.45 16.18 19.53 17.52 15.15 17.52" />
        <path
          data-fill="surface"
          d="M5 9.5H14.4C16.24 9.5 16.85 10.17 16.76 11.95L16.66 13.94C16.42 18.47 14.5 20.6 9.7 20.6S2.98 18.47 2.74 13.94L2.64 11.95C2.55 10.17 3.16 9.5 5 9.5Z"
        />
        <path data-fill="cutout" d="M6.3 13.45C6.37 15.43 6.82 16.32 8.45 16.76" />
      </g>
      <path data-part="steam" d="M7.16 6.21C7.76 4.67 5.89 4.25 6.76 2.51" />
      <path data-part="curl" d="M12.56 6.21C13.16 4.67 11.29 4.25 12.16 2.51" />
    </AnimatedIcon>
  );
}

/** Takeaway cup. */
export function CoffeeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee-2">
      <g data-part="cup">
        <path
          data-fill="solid"
          d="M5.05 7.25L6.55 18.16C6.85 20.36 7.85 21 10.1 21H13.9C16.15 21 17.15 20.36 17.45 18.16L18.95 7.25"
        />
        <path
          data-part="heart"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 17.86C11.69 17.86 8.85 15.9 8.85 14.08C8.85 12.12 10.97 11.55 12 12.88C13.03 11.55 15.15 12.12 15.15 14.08C15.15 15.9 12.31 17.86 12 17.86Z"
        />
        <path data-fill="hole" stroke="none" d="M3.5 6.25H20.5L20.1 9.56H3.9Z" />
        <g data-part="lid">
          <path
            data-fill="solid"
            d="M5.75 7.25L6.14 5.2C6.45 3.57 7.34 3.25 9.13 3.25H14.87C16.66 3.25 17.55 3.57 17.86 5.2L18.25 7.25Z"
          />
          <path d="M3.45 7.25H20.55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Coffee bean. */
export function CoffeeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee-3">
      <g data-part="seed">
        <g data-part="shoot" opacity="0">
          <path d="M8.8 8.8Q7.38 7.49 6.38 6.5" />
          <path
            stroke="none"
            fill="currentColor"
            d="M6.67 6.75C5.58 8.54 3.15 8.84 0.9 7.52C0.36 7.2 0.37 6.92 0.75 6.54C2.56 4.72 5.13 4.95 6.64 6.24Q6.89 6.4 6.67 6.75Z"
          />
          <path
            data-part="leaf"
            stroke="none"
            fill="currentColor"
            d="M6.15 6.68C4.18 5.53 3.62 2.91 4.58 0.75C4.8 0.24 5.13 0.2 5.54 0.52C7.48 1.95 7.57 4.8 6.86 6.55Q6.67 6.99 6.15 6.68Z"
          />
        </g>
        <path
          data-fill="surface"
          d="M5.81 19.04C3.01 16.23 3.86 11.36 7.57 7.57C8.87 6.24 9.41 5.42 10.54 4.72C13.27 3.02 15.9 2.67 18.19 4.96C20.99 7.77 20.14 12.64 16.43 16.43C15.13 17.76 14.59 18.58 13.46 19.28C10.73 20.98 8.1 21.33 5.81 19.04Z"
        />
        <path
          data-part="seam"
          data-fill="cutout"
          d="M7.62 16.1C10.36 15.95 11.91 14.67 12 12C12.09 9.33 13.64 8.05 16.38 7.9"
        />
      </g>
    </AnimatedIcon>
  );
}
