import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Windsock. */
export function WindsockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="windsock">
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
