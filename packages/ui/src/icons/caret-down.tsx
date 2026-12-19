import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Caret down. */
export function CaretDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="caret-down">
      <path
        data-part="wedge"
        data-fill="solid"
        d="M12 7.44C14.1 7.44 16.38 7.47 17.78 7.6C19.38 7.75 19.78 8.57 18.88 10.02C17.66 11.98 15.28 15.02 13.65 16.72C12.98 17.42 12.52 17.69 12 17.69C11.48 17.69 11.02 17.42 10.35 16.72C8.72 15.02 6.34 11.98 5.12 10.02C4.22 8.57 4.62 7.75 6.22 7.6C7.62 7.47 9.9 7.44 12 7.44Z"
      />
    </AnimatedIcon>
  );
}
