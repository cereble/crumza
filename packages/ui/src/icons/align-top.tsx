import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align top. */
export function AlignTopIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-top">
      <path data-part="rail" data-fill="ink" d="M3 3.32C3.64 3.03 4.33 3 5.72 3H18.28C19.67 3 20.36 3.03 21 3.32" />
      <path
        data-part="column"
        data-fill="solid"
        d="M4.8 9.82V17.98C4.8 19.84 5.36 20.4 7.22 20.4H7.46C9.32 20.4 9.88 19.84 9.88 17.98V9.82C9.88 7.96 9.32 7.4 7.46 7.4H7.22C5.36 7.4 4.8 7.96 4.8 9.82Z"
      />
      <path
        data-part="block"
        data-fill="solid"
        d="M14.12 9.82V13.58C14.12 15.44 14.68 16 16.54 16H16.78C18.64 16 19.2 15.44 19.2 13.58V9.82C19.2 7.96 18.64 7.4 16.78 7.4H16.54C14.68 7.4 14.12 7.96 14.12 9.82Z"
      />
    </AnimatedIcon>
  );
}
