import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Box. */
export function BoxIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="box">
      <g data-part="first">
        <path
          data-fill="solid"
          d="M4.15 10.85L5.87 7.03C6.48 5.67 7 5.32 8.53 5.32H9.21Q10.36 5.32 10.36 6.47V9.7Q10.36 10.85 9.21 10.85Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="solid"
          d="M19.85 10.85L18.13 7.03C17.52 5.67 17 5.32 15.47 5.32H14.79Q13.64 5.32 13.64 6.47V9.7Q13.64 10.85 14.79 10.85Z"
        />
      </g>
      <g data-part="bin">
        <path
          data-fill="solid"
          d="M4.15 10.85H19.85V16.32C19.85 19.88 18.68 21.05 15.12 21.05H8.88C5.32 21.05 4.15 19.88 4.15 16.32Z"
        />
        <path data-fill="cutout" d="M9.73 15.96H14.27" />
        <path data-fill="cutout" d="M2.85 10.85H21.15" />
      </g>
      <g data-part="light" opacity="0">
        <path
          fill="currentColor"
          stroke="none"
          d="M12 3.3C12.85 3.3 12.31 5.35 13.89 5.76C15.12 6.12 15.12 6.67 13.89 7.03C12.31 7.44 12.85 9.49 12 9.49C11.15 9.49 11.69 7.44 10.11 7.03C8.88 6.67 8.88 6.12 10.11 5.76C11.69 5.35 11.15 3.3 12 3.3Z"
        />
      </g>
    </AnimatedIcon>
  );
}
