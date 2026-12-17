import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cart, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart">
      <g data-part="box">
        <rect data-fill="solid" x="10" y="7.5" width="5" height="4.5" rx="1" />
      </g>
      <g data-part="cart">
        <path d="M2.5 3.5h2.2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L20.5 7H6" />
        <g data-part="wheels">
          <circle data-fill="solid" cx="9" cy="20" r="1.4" />
          <circle data-fill="solid" cx="17" cy="20" r="1.4" />
        </g>
      </g>
      <g data-part="speed">
        <path d="M1 9h2.5M0.5 12h3M1 15h2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Cart 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CartIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart-2">
      <g data-part="track">
        <circle cx="12" cy="9.5" r="11" />
      </g>
      <g data-part="trail">
        <path d="M1 13.5h3M0 17h3.5" />
      </g>
      <g data-part="loop">
        <path d="M2.5 4h2.2l.7 3" />
        <path data-fill="solid" d="M5.4 7h14.6l-1.6 7.6a1.5 1.5 0 0 1-1.5 1.2H8.4a1.5 1.5 0 0 1-1.5-1.2z" />
        <g data-part="plus">
          <path data-fill="cutout" d="M12.7 9.2v4.4M10.5 11.4h4.4" />
        </g>
        <g data-part="w1">
          <circle data-fill="solid" cx="9" cy="19.6" r="1.4" />
        </g>
        <g data-part="w2">
          <circle data-fill="solid" cx="16.6" cy="19.6" r="1.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Cart 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CartIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart-3">
      <g data-part="dust">
        <path d="M3 21.5H1M5 22.8H2.5" />
      </g>
      <g data-part="thud">
        <path d="M7.6 14.5 6 13.3M19.2 14.5l1.6-1.2M21 18h1.8" />
      </g>
      <g data-part="truck">
        <path d="M3.5 3h2v14.5h13.5" />
        <g data-part="wheel">
          <circle data-fill="solid" cx="7.5" cy="20" r="1.5" />
        </g>
        <g data-part="box">
          <rect data-fill="solid" x="9" y="8.5" width="8.5" height="8" rx="1.5" />
          <path data-fill="cutout" d="M13.25 8.5v3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
