import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Open in window. */
export function OpenInWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="open-in-window">
      <path
        data-part="source"
        data-fill="solid"
        d="M6.78 9.12H10.6C13.91 9.12 15.1 10.33 15.1 13.64V17.08C15.1 20.49 13.83 21.76 10.42 21.76H6.78C3.39 21.76 2.24 20.54 2.24 17.28V13.64C2.24 10.33 3.39 9.12 6.78 9.12Z"
      />
      <g data-part="window">
        <path
          data-fill="paper"
          stroke="none"
          d="M13.31 .21H16.56Q17.94 .21 17.94 1.59V16.61Q17.94 17.99 16.56 17.99H13.31C8.13 17.99 6.31 16.11 6.31 10.97V7.23C6.31 2.09 8.13 .21 13.31 .21Z"
        />
        <path
          data-fill="solid"
          d="M13.31 3H17.19C20.31 3 21.35 4.04 21.35 7.16V11.04C21.35 14.16 20.31 15.2 17.19 15.2H13.31C10.19 15.2 9.15 14.16 9.15 11.04V7.16C9.15 4.04 10.19 3 13.31 3Z"
        />
      </g>
      <g data-part="arrow">
        <path data-fill="cutout" d="M13.1 11.25L17.05 7.3" />
        <path data-fill="cutout" d="M13.42 6.78H15.76C17.12 6.78 17.57 7.23 17.57 8.59V10.93" />
      </g>
    </AnimatedIcon>
  );
}
