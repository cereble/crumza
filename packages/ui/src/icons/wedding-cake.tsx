import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wedding cake. */
export function WeddingCakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wedding-cake">
      <g data-part="base">
        <path
          data-fill="solid"
          d="M5.31 16.24c-2.13 0-2.89.76-2.89 2.71s.76 2.71 2.89 2.71h13.38c2.13 0 2.89-.76 2.89-2.71s-.76-2.71-2.89-2.71"
        />
        <g data-part="middle">
          <path data-fill="solid" d="M5.31 16.24v-1.69c0-1.71.64-2.4 2.42-2.4h8.54c1.78 0 2.42.69 2.42 2.4v1.69" />
          <path data-fill="solid" stroke="none" d="M5.97 15.42h12.06v1.18H5.97Z" />
          <g data-part="top">
            <path data-fill="solid" d="M7.73 12.15V10.6c0-1.58.65-2.2 2.31-2.2h3.92c1.66 0 2.31.62 2.31 2.2v1.55" />
          </g>
          <path data-fill="cutout" d="M8.43 12.15h7.14" />
        </g>
        <path
          data-fill="cutout"
          d="M5.94 16.24c.85.28 1.48 1.24 3.03 1.24 1.22 0 2.2-.66 3.03-1.24.83.58 1.81 1.24 3.03 1.24 1.55 0 2.18-.96 3.03-1.24"
        />
      </g>
      <g data-part="heart">
        <path
          data-fill="always"
          stroke="none"
          d="M12 6.34c-.25 0-1.22-.51-1.96-1.09-.92-.72-1.72-1.4-1.72-2.33C8.32.86 10.9.27 12 2.16c1.1-1.89 3.68-1.3 3.68.76 0 .93-.8 1.61-1.72 2.33-.74.58-1.71 1.09-1.96 1.09Z"
        />
      </g>
    </AnimatedIcon>
  );
}
