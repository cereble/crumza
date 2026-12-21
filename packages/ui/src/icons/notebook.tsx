import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Notebook. */
export function NotebookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook">
      <g data-part="journal">
        <path
          data-fill="solid"
          d="M5.49 8.12C5.49 4.47 6.83 3.13 10.48 3.13H15.48C19.13 3.13 20.47 4.47 20.47 8.12V15.88C20.47 19.53 19.13 20.87 15.48 20.87H10.48C6.83 20.87 5.49 19.53 5.49 15.88Z"
        />
        <path d="M2.85 8H7.19M2.85 12H7.19M2.85 16H7.19" />
        <path data-fill="cutout" d="M6.52 8H7.19M6.52 12H7.19M6.52 16H7.19" />
      </g>
      <path
        data-part="ink"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M10.83 15.51H16.41C17.54 15.51 17.54 17.21 16.41 17.21H10.83C9.7 17.21 9.7 15.51 10.83 15.51Z"
      />
      <path
        data-part="pencil"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M10.69 13.29Q10.31 13.34 10.36 12.96L10.53 11.21Q10.58 10.71 10.94 10.35L13.65 7.64C15.14 6.15 17.5 8.51 16.01 10L13.3 12.71Q12.94 13.07 12.44 13.12Z"
      />
    </AnimatedIcon>
  );
}
