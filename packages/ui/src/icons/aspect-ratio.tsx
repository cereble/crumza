import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Aspect ratio. */
export function AspectRatioIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="aspect-ratio">
      <g data-part="ne">
        <path data-fill="solid" stroke="none" d="M21.79 14.97V8.67C21.79 5.84 20.82 4.87 17.99 4.87H11.69V14.97Z" />
        <path d="M21.79 14.97V8.67C21.79 5.84 20.82 4.87 17.99 4.87H11.69" />
      </g>
      <g data-part="sw">
        <path data-fill="solid" stroke="none" d="M2.21 9.03V15.33C2.21 18.16 3.18 19.13 6.01 19.13H12.31V9.03Z" />
        <path d="M2.21 9.03V15.33C2.21 18.16 3.18 19.13 6.01 19.13H12.31" />
      </g>
      <g data-part="nw">
        <path data-fill="solid" stroke="none" d="M2.21 14.97V8.67C2.21 5.84 3.18 4.87 6.01 4.87H12.31V14.97Z" />
        <path d="M2.21 14.97V8.67C2.21 5.84 3.18 4.87 6.01 4.87H12.31" />
        <path data-fill="cutout" d="M6.31 12.43V10.52Q6.31 8.97 7.86 8.97H9.77" />
      </g>
      <g data-part="se">
        <path data-fill="solid" stroke="none" d="M21.79 9.03V15.33C21.79 18.16 20.82 19.13 17.99 19.13H11.69V9.03Z" />
        <path d="M21.79 9.03V15.33C21.79 18.16 20.82 19.13 17.99 19.13H11.69" />
        <path data-fill="cutout" d="M17.69 11.57V13.48Q17.69 15.03 16.14 15.03H14.23" />
      </g>
    </AnimatedIcon>
  );
}
