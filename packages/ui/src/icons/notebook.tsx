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

/** Notepad. */
export function NotebookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook-2">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M9 4.5H15C18.9 4.5 20.25 5.85 20.25 9.75V16C20.25 19.9 18.9 21.25 15 21.25H9C5.1 21.25 3.75 19.9 3.75 16V9.75C3.75 5.85 5.1 4.5 9 4.5Z"
        />
        <path d="M8 2.35V6.8M12 2.35V6.8M16 2.35V6.8" />
        <path data-fill="cutout" d="M8 5.9V6.8M12 5.9V6.8M16 5.9V6.8" />
        <path data-part="down" data-fill="cutout" d="M7.6 15.4H11.45" />
        <path data-part="up" data-fill="cutout" d="M7.6 11.4H16.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Open notebook. */
export function NotebookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook-3">
      <g data-part="pages">
        <path
          data-fill="solid"
          d="M6.45 4.48H17.55C20.34 4.48 21.36 5.5 21.36 8.29V16.5C21.36 18.17 20.75 18.68 19.12 18.68C16.43 18.68 14.82 19 13.17 19.94Q12 20.61 10.83 19.94C9.18 19 7.57 18.68 4.88 18.68C3.25 18.68 2.64 18.17 2.64 16.5V8.29C2.64 5.5 3.66 4.48 6.45 4.48Z"
        />
      </g>
      <path data-part="spine" data-fill="cutout" d="M12 5.6V19.08" />
      <path data-part="writing" data-fill="cutout" d="M5.93 9.74H8.71M5.93 13.66H7.71" />
      <path
        data-part="ribbon"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M14.64 5.6Q14.64 4.97 15.27 4.97H18.09Q18.72 4.97 18.72 5.6V12.59Q18.72 13.57 18.03 12.93L17.06 12Q16.68 11.65 16.3 12L15.33 12.93Q14.64 13.57 14.64 12.59Z"
      />
    </AnimatedIcon>
  );
}
