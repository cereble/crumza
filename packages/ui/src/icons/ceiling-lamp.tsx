import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ceiling lamp. */
export function CeilingLampIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ceiling-lamp">
      <g data-part="cord">
        <path d="M12 1.95V5.65" />
        <path data-fill="solid" d="M8.8 13.5C8.8 15.61 9.99 16.94 12 16.94S15.2 15.61 15.2 13.5Z" />
        <path
          data-fill="solid"
          d="M12 5.65C7.56 5.65 4.8 8.82 4.8 12.1C4.8 13.1 5.28 13.5 6.42 13.5H17.58C18.72 13.5 19.2 13.1 19.2 12.1C19.2 8.82 16.44 5.65 12 5.65Z"
        />
        <path data-fill="cutout" d="M10.29 13.5H13.71" />
      </g>
      <g data-part="sheen">
        <path data-fill="cutout" d="M8.8 10.22C9.26 9.56 9.94 9.12 10.77 8.98" />
      </g>
      <g data-part="west">
        <path d="M7.49 17.85L6.08 19.23" />
      </g>
      <g data-part="south">
        <path d="M12 19.98V22.03" />
      </g>
      <g data-part="east">
        <path d="M16.51 17.85L17.92 19.23" />
      </g>
    </AnimatedIcon>
  );
}
