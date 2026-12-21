import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Open notebook. */
export function OpenNotebookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="open-notebook">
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
