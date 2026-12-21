import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sharpened pencil. */
export function SharpenedPencilIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sharpened-pencil">
      <g opacity="0" data-part="first">
        <circle cx="6.51" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g opacity="0" data-part="next">
        <circle cx="12" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g opacity="0" data-part="last">
        <circle cx="17.49" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g data-part="travel">
        <g data-part="press">
          <g data-part="pencil">
            <path
              data-fill="solid"
              d="M11.17 3.67H12.83C15.04 3.67 15.83 4.46 15.83 6.67V13.03C15.83 14.16 15.7 14.66 15.13 15.59L12 20.64L8.87 15.59C8.3 14.66 8.17 14.16 8.17 13.03V6.67C8.17 4.46 8.96 3.67 11.17 3.67Z"
            />
            <path data-fill="cutout" d="M9.02 7.97H14.98M9.26 13.46L11.17 14.21Q12 14.54 12.83 14.21L14.74 13.46" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
