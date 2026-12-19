import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border top. */
export function BorderTopIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-top">
      <path
        data-part="far"
        data-fill="ink"
        d="M4 19.96h.2v.2h-.2ZM7.8 20.1h.2v.2h-.2ZM11.9 20.1h.2v.2h-.2ZM16 20.1h.2v.2h-.2ZM19.8 19.96h.2v.2h-.2Z"
      />
      <path data-part="inner" data-fill="ink" d="M3.7 16h.2v.2h-.2ZM11.9 16h.2v.2h-.2ZM20.1 16h.2v.2h-.2Z" />
      <path
        data-part="middle"
        data-fill="ink"
        d="M3.7 11.9h.2v.2h-.2ZM7.8 11.9h.2v.2h-.2ZM11.9 11.9h.2v.2h-.2ZM16 11.9h.2v.2h-.2ZM20.1 11.9h.2v.2h-.2Z"
      />
      <path data-part="near" data-fill="ink" d="M3.7 7.8h.2v.2h-.2ZM11.9 7.8h.2v.2h-.2ZM20.1 7.8h.2v.2h-.2Z" />
      <path
        data-part="rule"
        data-fill="ink"
        d="M3.8 4.15C4.14 3.87 4.68 3.8 5.84 3.8H18.16C19.32 3.8 19.86 3.87 20.2 4.15"
      />
    </AnimatedIcon>
  );
}
