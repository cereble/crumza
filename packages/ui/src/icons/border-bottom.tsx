import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border bottom. */
export function BorderBottomIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-bottom">
      <path
        data-part="far"
        data-fill="ink"
        d="M4 3.84h.2v.2h-.2ZM7.8 3.7h.2v.2h-.2ZM11.9 3.7h.2v.2h-.2ZM16 3.7h.2v.2h-.2ZM19.8 3.84h.2v.2h-.2Z"
      />
      <path data-part="inner" data-fill="ink" d="M3.7 7.8h.2v.2h-.2ZM11.9 7.8h.2v.2h-.2ZM20.1 7.8h.2v.2h-.2Z" />
      <path
        data-part="middle"
        data-fill="ink"
        d="M3.7 11.9h.2v.2h-.2ZM7.8 11.9h.2v.2h-.2ZM11.9 11.9h.2v.2h-.2ZM16 11.9h.2v.2h-.2ZM20.1 11.9h.2v.2h-.2Z"
      />
      <path data-part="near" data-fill="ink" d="M3.7 16h.2v.2h-.2ZM11.9 16h.2v.2h-.2ZM20.1 16h.2v.2h-.2Z" />
      <path
        data-part="rule"
        data-fill="ink"
        d="M3.8 19.85C4.14 20.13 4.68 20.2 5.84 20.2H18.16C19.32 20.2 19.86 20.13 20.2 19.85"
      />
    </AnimatedIcon>
  );
}
