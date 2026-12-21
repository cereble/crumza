import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Colour mix. */
export function ColourMixIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="colour-mix">
      <path
        data-part="drop"
        data-fill="solid"
        d="M12 4.537C14.061 4.537 15.503 5.345 15.503 6.663C15.503 7.8 14.33 8.394 13.014 8.904C12.36 9.156 11.64 9.156 10.986 8.904C9.67 8.394 8.497 7.8 8.497 6.663C8.497 5.345 9.939 4.537 12 4.537Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M18.74 16.211C17.709 17.997 16.289 18.841 15.148 18.182C14.163 17.614 14.235 16.301 14.451 14.906C14.56 14.214 14.92 13.59 15.465 13.15C16.565 12.266 17.666 11.547 18.651 12.115C19.792 12.774 19.771 14.426 18.74 16.211Z"
      />
      <path
        data-part="left"
        data-fill="solid"
        d="M5.26 16.211C4.229 14.426 4.208 12.774 5.349 12.115C6.334 11.547 7.435 12.266 8.535 13.15C9.08 13.59 9.44 14.214 9.549 14.906C9.765 16.301 9.837 17.614 8.852 18.182C7.711 18.841 6.291 17.997 5.26 16.211Z"
      />
    </AnimatedIcon>
  );
}
