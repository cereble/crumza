import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plus minus. */
export function PlusMinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus-minus">
      <path data-part="cross" data-fill="ink" d="M4 9.32H20M12 3.56V9.32V15.08" />
      <path data-part="beam" data-fill="ink" d="M4 20.1H20" />
    </AnimatedIcon>
  );
}
