import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Laptop, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LaptopIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="laptop">
      <g data-part="glow">
        <path d="M10.09 2.9L8.36 1.9" />
        <path d="M10.9 2.09L9.9 0.36" />
        <path d="M12 1.8L12 -0.2" />
        <path d="M13.1 2.09L14.1 0.36" />
        <path d="M13.91 2.9L15.64 1.9" />
      </g>
      <g data-part="screen">
        <path data-fill="solid" d="M4.5 16V6.5A1.5 1.5 0 0 1 6 5h12a1.5 1.5 0 0 1 1.5 1.5V16" />
        <g data-part="text">
          <path data-fill="cutout" d="M8.5 9.25h7M8.5 12.25h4" />
        </g>
      </g>
      <g data-part="base">
        <path data-fill="solid" d="M4.5 16h15l2 3.2a.55.55 0 0 1-.45.8H2.95a.55.55 0 0 1-.45-.8z" />
        <path data-fill="cutout" d="M5.5 16h13" />
      </g>
    </AnimatedIcon>
  );
}
