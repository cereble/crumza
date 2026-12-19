import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Selector. */
export function SelectorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="selector">
      <path
        data-part="upper-left"
        data-fill="ink"
        d="M6.9 8.44c1.08 -1.12 2.56 -2.73 3.96 -3.7c0.47 -0.326 0.79 -0.53 1.14 -0.64"
      />
      <path
        data-part="upper-right"
        data-fill="ink"
        d="M17.1 8.44c-1.08 -1.12 -2.56 -2.73 -3.96 -3.7c-0.47 -0.326 -0.79 -0.53 -1.14 -0.64"
      />
      <path
        data-part="lower-left"
        data-fill="ink"
        d="M6.9 15.56c1.08 1.12 2.56 2.73 3.96 3.7c0.47 0.326 0.79 0.53 1.14 0.64"
      />
      <path
        data-part="lower-right"
        data-fill="ink"
        d="M17.1 15.56c-1.08 1.12 -2.56 2.73 -3.96 3.7c-0.47 0.326 -0.79 0.53 -1.14 0.64"
      />
    </AnimatedIcon>
  );
}
