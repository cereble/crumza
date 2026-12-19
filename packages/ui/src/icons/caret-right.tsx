import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Caret right. */
export function CaretRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="caret-right">
      <path
        data-part="wedge"
        data-fill="solid"
        d="M7.44 12C7.44 9.9 7.47 7.62 7.6 6.22C7.75 4.62 8.57 4.22 10.02 5.12C11.98 6.34 15.02 8.72 16.72 10.35C17.42 11.02 17.69 11.48 17.69 12C17.69 12.52 17.42 12.98 16.72 13.65C15.02 15.28 11.98 17.66 10.02 18.88C8.57 19.78 7.75 19.38 7.6 17.78C7.47 16.38 7.44 14.1 7.44 12Z"
      />
    </AnimatedIcon>
  );
}
