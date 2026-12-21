import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Palette. */
export function PaletteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette">
      <path
        data-part="board"
        data-fill="solid"
        d="M12.19 2.89C17.91 2.89 21.3 6.29 21.3 11.26C21.3 14.46 19.61 16.63 17 16.63C16.05 16.63 15.41 16.41 14.52 16.41C13.46 16.41 12.81 17.07 12.81 17.97C12.81 18.59 13.12 18.97 13.12 19.6C13.12 20.69 12.37 21.19 10.99 21.19C6.08 21.19 2.8 17.28 2.8 12.08C2.8 6.53 6.64 2.89 12.19 2.89Z"
      />
      <circle data-part="ochre" data-fill="hole" stroke="none" fill="currentColor" cx="6.88" cy="13.92" r="1.29" />
      <circle data-part="coral" data-fill="hole" stroke="none" fill="currentColor" cx="7.98" cy="8.71" r="1.29" />
      <circle data-part="violet" data-fill="hole" stroke="none" fill="currentColor" cx="12.9" cy="6.96" r="1.29" />
      <circle data-part="teal" data-fill="hole" stroke="none" fill="currentColor" cx="17.02" cy="10.65" r="1.29" />
    </AnimatedIcon>
  );
}
