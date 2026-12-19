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

/** Cart plus. */
export function CartIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart-2">
      <g data-part="item" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M9 1.3h.8c1.06 0 1.4.34 1.4 1.4v.8c0 1.06-.34 1.4-1.4 1.4H9c-1.06 0-1.4-.34-1.4-1.4v-.8c0-1.06.34-1.4 1.4-1.4Z"
        />
      </g>
      <g data-part="trolley">
        <path d="M3.24 3.37C4.6 3.37 5.02 4.04 5.5 6.35" />
        <path
          data-fill="surface"
          d="M5.5 6.35H18.4C20.83 6.44 21.3 7.18 20.85 9.38L20.12 12.9C19.6 15.41 18.65 16.34 15.78 16.45H11.12C8.05 16.45 7.25 15.5 6.67 12.58Z"
        />
        <circle data-fill="always" stroke="none" cx="9.11" cy="20.4" r="1.5" />
        <circle data-fill="always" stroke="none" cx="17.45" cy="20.4" r="1.5" />
      </g>
      <g data-part="plus">
        <path data-fill="cutout" d="M11.25 11.4h4.3M13.4 9.25v4.3" />
      </g>
    </AnimatedIcon>
  );
}

/** Handcart. */
export function CartIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart-3">
      <g data-part="dolly">
        <path d="M3.6 2.95H4.04C5.54 2.95 5.9 3.63 5.9 5.12V13.36C5.9 15.47 6.6 16.2 8.75 16.2H19.84" />
        <circle data-fill="solid" cx="8.58" cy="18.87" r="2.24" />
      </g>
      <g data-part="load">
        <path
          data-fill="solid"
          d="M12.91 6.75H15.7C18.12 6.75 18.73 7.42 18.73 9.97V13.17C18.73 15.57 18.12 16.2 15.7 16.2H12.91C10.49 16.2 9.88 15.57 9.88 13.17V9.97C9.88 7.42 10.49 6.75 12.91 6.75Z"
        />
        <path data-fill="hole" fill="currentColor" stroke="none" d="M13.455 5.9h1.7v3.81a.85.85 0 0 1-1.7 0Z" />
      </g>
    </AnimatedIcon>
  );
}
