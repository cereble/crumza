import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Upload. */
export function UploadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload">
      <path
        data-part="tray"
        data-fill="ink"
        d="M3.36 14.54C3.36 19.26 4.71 20.63 9.21 20.63H14.79C19.29 20.63 20.64 19.26 20.64 14.54"
      />
      <g data-part="arrow">
        <path
          data-fill="ink"
          d="M7.31 7.87C8.21 6.9 9.26 5.89 10.31 4.95C11.62 3.78 12.38 3.78 13.69 4.95C14.74 5.89 15.79 6.9 16.69 7.87"
        />
        <path data-part="shaft" data-fill="ink" d="M12 4.21V13.92" />
      </g>
      <path
        data-part="file"
        data-fill="solid"
        opacity="0"
        d="M9.18 11.84C9.18 10.18 9.66 9.72 11.33 9.72H11.72C12.16 9.72 12.45 9.83 12.77 10.15L14.38 11.76C14.69 12.07 14.82 12.35 14.82 12.83V14.1C14.82 15.79 14.33 16.25 12.68 16.25H11.32C9.67 16.25 9.18 15.79 9.18 14.1Z"
      />
    </AnimatedIcon>
  );
}

/** Cloud upload. */
export function UploadIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload-2">
      <g data-part="cloud">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.16 11.96C4.05 11.96 2.81 11.25 2.81 9.4C2.81 7.61 4.06 6.64 6.37 6.64C7.21 4.65 8.54 3.73 11.07 3.73C13.94 3.73 15.65 5.17 16.08 7.23C19.26 6.61 21.19 7.78 21.19 9.58C21.19 11.42 19.87 11.96 17.84 11.96V12.81C16.89 12.81 16.71 11.98 15.15 10.18C13.89 8.97 13.2 8.42 12 8.42C10.8 8.42 10.11 8.97 8.85 10.18C7.29 11.98 7.11 12.81 6.16 12.81Z"
        />
        <path d="M6.16 11.96C4.05 11.96 2.81 11.25 2.81 9.4C2.81 7.61 4.06 6.64 6.37 6.64C7.21 4.65 8.54 3.73 11.07 3.73C13.94 3.73 15.65 5.17 16.08 7.23C19.26 6.61 21.19 7.78 21.19 9.58C21.19 11.42 19.87 11.96 17.84 11.96" />
      </g>
      <path
        data-part="tip"
        data-fill="ink"
        d="M8.54 15.85C9.38 14.94 10.26 14.01 11.01 13.34Q12 12.46 12.99 13.34C13.74 14.01 14.62 14.94 15.46 15.85"
      />
      <path data-part="shaft" data-fill="ink" d="M12 13.04V20.57" />
      <path
        data-part="next"
        data-fill="ink"
        opacity="0"
        d="M8.54 15.85C9.38 14.94 10.26 14.01 11.01 13.34Q12 12.46 12.99 13.34C13.74 14.01 14.62 14.94 15.46 15.85"
      />
    </AnimatedIcon>
  );
}

/** Export file. */
export function UploadIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload-3">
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
