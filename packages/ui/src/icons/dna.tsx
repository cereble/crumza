import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** DNA. */
export function DnaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dna">
      <g data-part="top">
        <path data-fill="ink" d="M12 12C12.41 7.39 12.33 3.61 6.99 3.88" />
        <path d="M11.55 6.37L8.95 8.97M8.99 4.19L6.58 6.6" />
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M12 12C7.39 12.41 3.61 12.33 3.88 6.99" />
        <path d="M6.37 11.55L8.97 8.95M4.19 8.99L6.6 6.58" />
      </g>
      <g data-part="bottom">
        <path data-fill="ink" d="M12 12C11.59 16.61 11.67 20.39 17.01 20.12" />
        <path d="M12.45 17.63L15.05 15.03M15.01 19.81L17.42 17.4" />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M12 12C16.61 11.59 20.39 11.67 20.12 17.01" />
        <path d="M17.63 12.45L15.03 15.05M19.81 15.01L17.4 17.42" />
      </g>
    </AnimatedIcon>
  );
}
