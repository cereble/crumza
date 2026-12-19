import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Border left. */
export function BorderLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="border-left">
      <path
        data-part="far"
        data-fill="ink"
        d="M20.16 4v.2h-.2v-.2ZM20.3 7.8v.2h-.2v-.2ZM20.3 11.9v.2h-.2v-.2ZM20.3 16v.2h-.2v-.2ZM20.16 19.8v.2h-.2v-.2Z"
      />
      <path data-part="inner" data-fill="ink" d="M16.2 3.7v.2h-.2v-.2ZM16.2 11.9v.2h-.2v-.2ZM16.2 20.1v.2h-.2v-.2Z" />
      <path
        data-part="middle"
        data-fill="ink"
        d="M12.1 3.7v.2h-.2v-.2ZM12.1 7.8v.2h-.2v-.2ZM12.1 11.9v.2h-.2v-.2ZM12.1 16v.2h-.2v-.2ZM12.1 20.1v.2h-.2v-.2Z"
      />
      <path data-part="near" data-fill="ink" d="M8 3.7v.2h-.2v-.2ZM8 11.9v.2h-.2v-.2ZM8 20.1v.2h-.2v-.2Z" />
      <path
        data-part="rule"
        data-fill="ink"
        d="M4.15 3.8C3.87 4.14 3.8 4.68 3.8 5.84V18.16C3.8 19.32 3.87 19.86 4.15 20.2"
      />
    </AnimatedIcon>
  );
}
