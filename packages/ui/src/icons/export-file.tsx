import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Export file. */
export function ExportFileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="export-file">
      <g data-part="box">
        <path
          data-fill="solid"
          stroke="none"
          d="M7.8 11.25C4.55 11.25 3.84 12.2 3.84 15.83C3.84 19.82 4.81 20.8 8.69 20.8H15.31C19.19 20.8 20.16 19.82 20.16 15.83C20.16 12.2 19.45 11.25 16.2 11.25H15.35V15.15C15.35 17.63 14.48 18.52 12 18.52C9.52 18.52 8.65 17.63 8.65 15.15V11.25Z"
        />
        <path d="M7.8 11.25C4.55 11.25 3.84 12.2 3.84 15.83C3.84 19.82 4.81 20.8 8.69 20.8H15.31C19.19 20.8 20.16 19.82 20.16 15.83C20.16 12.2 19.45 11.25 16.2 11.25" />
      </g>
      <g data-part="arrow">
        <path data-fill="ink" d="M12 4.22V10.38" />
        <path data-part="tail" data-fill="ink" d="M12 9.12V14.72" />
        <path data-part="left" data-fill="ink" d="M12 4C11.32 4 10.37 4.96 7.83 7.38" />
        <path data-part="right" data-fill="ink" d="M12 4C12.68 4 13.63 4.96 16.17 7.38" />
      </g>
    </AnimatedIcon>
  );
}
