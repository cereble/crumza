import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Basket. */
export function BasketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="basket">
      <path
        data-part="parcel"
        opacity="0"
        data-fill="solid"
        d="M11 2.55h2c.92 0 1.2.28 1.2 1.2v1.3c0 .92-.28 1.2-1.2 1.2h-2c-.92 0-1.2-.28-1.2-1.2v-1.3c0-.92.28-1.2 1.2-1.2Z"
      />
      <g data-part="fruit" opacity="0">
        <path
          data-fill="solid"
          d="M12 3.84c1.4-.54 2.25.12 2.25 1.48 0 1.42-.97 2.67-2.25 2.22-1.28.45-2.25-.8-2.25-2.22 0-1.36.85-2.02 2.25-1.48Z"
        />
        <path d="M12 3.8q0-1.03 1.05-1.62" />
      </g>
      <path data-part="left" data-fill="ink" d="M6 10.5 9.85 4" />
      <path data-part="right" data-fill="ink" d="M18 10.5 14.15 4" />
      <g data-part="body">
        <path
          data-fill="surface"
          d="M4 10.5h16l-1 5.84c-.54 3.15-1.35 3.91-4.78 3.91H9.78c-3.43 0-4.24-.76-4.78-3.91Z"
        />
        <path data-fill="ink" d="M2.8 10.5h18.4" />
        <path data-fill="cutout" d="M9.55 13.8l.4 3.34M14.45 13.8l-.4 3.34" />
      </g>
    </AnimatedIcon>
  );
}
