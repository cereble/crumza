import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border right. */
export function BorderRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-right">
      <path
        data-part="far"
        data-fill="ink"
        d="M3.84 4h.2v.2h-.2ZM3.7 7.8h.2v.2h-.2ZM3.7 11.9h.2v.2h-.2ZM3.7 16h.2v.2h-.2ZM3.84 19.8h.2v.2h-.2Z"
      />
      <path data-part="inner" data-fill="ink" d="M7.8 3.7h.2v.2h-.2ZM7.8 11.9h.2v.2h-.2ZM7.8 20.1h.2v.2h-.2Z" />
      <path
        data-part="middle"
        data-fill="ink"
        d="M11.9 3.7h.2v.2h-.2ZM11.9 7.8h.2v.2h-.2ZM11.9 11.9h.2v.2h-.2ZM11.9 16h.2v.2h-.2ZM11.9 20.1h.2v.2h-.2Z"
      />
      <path data-part="near" data-fill="ink" d="M16 3.7h.2v.2h-.2ZM16 11.9h.2v.2h-.2ZM16 20.1h.2v.2h-.2Z" />
      <path
        data-part="rule"
        data-fill="ink"
        d="M19.85 3.8C20.13 4.14 20.2 4.68 20.2 5.84V18.16C20.2 19.32 20.13 19.86 19.85 20.2"
      />
    </AnimatedIcon>
  );
}
