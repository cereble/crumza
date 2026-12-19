import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Caret left. */
export function CaretLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="caret-left">
      <path
        data-part="wedge"
        data-fill="solid"
        d="M16.56 12C16.56 14.1 16.53 16.38 16.4 17.78C16.25 19.38 15.43 19.78 13.98 18.88C12.02 17.66 8.98 15.28 7.28 13.65C6.58 12.98 6.31 12.52 6.31 12C6.31 11.48 6.58 11.02 7.28 10.35C8.98 8.72 12.02 6.34 13.98 5.12C15.43 4.22 16.25 4.62 16.4 6.22C16.53 7.62 16.56 9.9 16.56 12Z"
      />
    </AnimatedIcon>
  );
}
