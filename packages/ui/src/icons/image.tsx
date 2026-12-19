import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Image. */
export function ImageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image">
      <g data-part="landscape">
        <path
          data-fill="solid"
          d="M9.05 3H14.95C19.48 3 21 4.52 21 9.05V14.95C21 19.48 19.48 21 14.95 21H9.05C4.52 21 3 19.48 3 14.95V9.05C3 4.52 4.52 3 9.05 3Z"
        />
        <path d="M3.57 18.11L4.89 16.79M19.44 13.87L21 15.43" />
        <path
          data-fill="cutout"
          d="M4.67 17.01L7.1 14.58C8.15 13.54 9.11 13.54 10.16 14.58L10.91 15.32C11.65 16.05 12.28 16.05 13.01 15.32L15.27 12.98C16.4 11.82 17.4 11.82 18.55 12.98L19.63 14.06"
        />
      </g>
      <circle data-part="sun-disc" data-fill="hole" cx="8.4" cy="8.95" r="1.58" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}

/** Images. */
export function ImageIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image-2">
      <path data-part="rear" data-fill="ink" d="M8.3 3.25H16.68C20.03 3.25 21.15 4.37 21.15 7.72V15.7" />
      <g data-part="snapshot">
        <path
          data-fill="solid"
          d="M7.4 7.2H12.85C16.16 7.2 17.22 8.35 17.22 11.75V16.2C17.22 19.6 16.16 20.75 12.85 20.75H7.4C4 20.75 2.85 19.6 2.85 16.2V11.75C2.85 8.35 4 7.2 7.4 7.2Z"
        />
        <path d="M3.27 18.37L4.47 17.17M15.74 15.19L17.06 16.55" />
        <path
          data-fill="cutout"
          d="M4.28 17.36L6.03 15.61C6.94 14.7 7.62 14.7 8.53 15.61L9.11 16.19C9.68 16.76 10.2 16.76 10.77 16.19L12.39 14.52C13.36 13.52 14.12 13.52 15.09 14.52L15.86 15.31"
        />
        <circle data-fill="hole" cx="7.09" cy="11.25" r="1.32" fill="currentColor" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}

/** Photo. */
export function ImageIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image-3">
      <g data-part="frame">
        <path d="M6.75 8.1 12 3.15 17.25 8.1" />
        <rect data-fill="solid" stroke="none" x="4.28" y="7.85" width="15.44" height="12.7" rx="3.6" />
        <path
          data-fill="cutout"
          d="M4.89 18.22 6.93 16.28C7.87 15.39 8.72 15.25 9.89 16.2L10.36 16.58C11.27 17.31 11.72 17.32 12.51 16.48L14.12 14.77C15.23 13.59 15.96 13.68 17.14 14.93L19.32 17.24"
        />
        <path d="M9 7.85H15C18.45 7.85 19.72 9.12 19.72 12.57V15.83C19.72 19.28 18.45 20.55 15 20.55H9C5.55 20.55 4.28 19.28 4.28 15.83V12.57C4.28 9.12 5.55 7.85 9 7.85Z" />
        <circle data-part="sun" data-fill="hole" fill="currentColor" stroke="none" cx="8.52" cy="11.92" r="1.45" />
      </g>
      <circle fill="currentColor" stroke="none" cx="12" cy="3.15" r="1.35" />
    </AnimatedIcon>
  );
}
