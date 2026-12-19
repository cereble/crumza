import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border none. */
export function BorderNoneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-none">
      <path data-part="upper-left" data-fill="ink" d="M3.92 3.92h.2v.2h-.2ZM7.8 3.7h.2v.2h-.2ZM3.7 7.8h.2v.2h-.2Z" />
      <path data-part="upper-right" data-fill="ink" d="M19.88 3.92h.2v.2h-.2ZM16 3.7h.2v.2h-.2ZM20.1 7.8h.2v.2h-.2Z" />
      <path data-part="lower-right" data-fill="ink" d="M19.88 19.88h.2v.2h-.2ZM16 20.1h.2v.2h-.2ZM20.1 16h.2v.2h-.2Z" />
      <path data-part="lower-left" data-fill="ink" d="M3.92 19.88h.2v.2h-.2ZM7.8 20.1h.2v.2h-.2ZM3.7 16h.2v.2h-.2Z" />
      <path
        data-part="sides"
        data-fill="ink"
        d="M11.9 3.7h.2v.2h-.2ZM20.1 11.9h.2v.2h-.2ZM11.9 20.1h.2v.2h-.2ZM3.7 11.9h.2v.2h-.2Z"
      />
      <path
        data-part="cross"
        data-fill="ink"
        d="M7.8 11.9h.2v.2h-.2ZM11.9 7.8h.2v.2h-.2ZM16 11.9h.2v.2h-.2ZM11.9 16h.2v.2h-.2ZM11.9 11.9h.2v.2h-.2Z"
      />
    </AnimatedIcon>
  );
}
