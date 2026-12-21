import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cart. */
export function CartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart">
      <g data-part="parcel" opacity="0">
        <path
          data-fill="surface"
          d="M11.25 8.2H15.23C16.71 8.2 17.36 8.85 17.36 10.33V12.47C17.36 13.95 16.71 14.6 15.23 14.6H11.25C9.77 14.6 9.12 13.95 9.12 12.47V10.33C9.12 8.85 9.77 8.2 11.25 8.2Z"
        />
        <path data-fill="hole" fill="currentColor" stroke="none" d="M12.39 7.35h1.7v2.42a.85.85 0 0 1-1.7 0Z" />
      </g>
      <g data-part="basket">
        <path d="M2.95 3.31C4.26 3.31 4.59 3.99 5.12 6.53" />
        <path
          data-fill="surface"
          d="M5.12 6.53H18.61C20.97 6.53 21.45 7.1 21 9.31L20.32 12.72C19.77 15.47 18.77 16.35 15.81 16.35H10.89C7.85 16.35 6.95 15.58 6.39 12.62Z"
        />
        <circle data-fill="always" stroke="none" cx="8.99" cy="20.37" r="1.48" />
        <circle data-fill="always" stroke="none" cx="17.59" cy="20.37" r="1.48" />
      </g>
      <g data-part="back">
        <path data-fill="cutout" d="M10.35 12.72V10.08" />
      </g>
      <g data-part="middle">
        <path data-fill="cutout" d="M13.36 12.72V10.08" />
      </g>
      <g data-part="front">
        <path data-fill="cutout" d="M16.37 12.72V10.08" />
      </g>
    </AnimatedIcon>
  );
}
