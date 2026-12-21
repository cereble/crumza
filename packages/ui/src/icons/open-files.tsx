import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Open files. */
export function OpenFilesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="open-files">
      <g data-part="folder">
        <path
          data-fill="solid"
          d="M2.72 9C2.72 5.21 3.85 4.12 7 4.12H8C11.06 4.12 10.41 6.7 13.24 6.7H16.3C18.77 6.7 19.8 7.64 19.8 10.45V14.32C19.8 17.08 18.14 18.61 15.3 18.61H7.05C3.97 18.61 2.72 18.45 2.72 16.45Z"
        />
        <g data-part="sheet" opacity="0">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M9.3 2.15H13.05C15.43 2.15 16.25 3 16.25 5.4V11.72Q16.25 13.3 14.66 13.3H8.17Q6.14 13.3 6.14 11.26V5.4C6.14 3 6.92 2.15 9.3 2.15Z"
          />
          <path data-part="title" d="M9.35 5.35h3.7" />
          <path data-part="text" d="M9.35 8.23h2.16" />
        </g>
        <g data-part="cover">
          <path
            data-fill="knockout"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M8.88 10.62H18.83C21.36 10.62 22.11 11.55 21.33 13.96L20.25 17.23C19.52 19.43 18.54 20.04 16.07 20.04H5.63C3.02 20.04 2.16 18.93 3.14 16.67L4.31 13.44C5.15 11.18 6.14 10.62 8.88 10.62Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
