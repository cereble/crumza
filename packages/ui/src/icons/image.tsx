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
