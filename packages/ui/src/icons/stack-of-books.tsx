import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stack of books. */
export function StackOfBooksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stack-of-books">
      <g data-part="shelf">
        <g data-part="top">
          <path
            data-fill="solid"
            d="M16.73 3.29H6.7C5.47 3.29 4.8 3.98 4.8 5.07S5.47 6.85 6.7 6.85H16.73C17.3 6.85 17.49 6.66 17.01 6.23C16.16 5.45 16.16 4.69 17.01 3.91C17.49 3.48 17.3 3.29 16.73 3.29Z"
          />
          <path data-fill="cutout" d="M8.92 4.33V5.8" />
        </g>
        <g data-part="middle">
          <path
            data-fill="solid"
            d="M5.92 10.05H19.16C20.53 10.05 21.27 10.82 21.27 12S20.53 13.95 19.16 13.95H5.92C5.33 13.95 5.14 13.76 5.63 13.31C6.6 12.42 6.6 11.58 5.63 10.69C5.14 10.24 5.33 10.05 5.92 10.05Z"
          />
          <path data-fill="cutout" d="M16.84 11.19V12.81" />
        </g>
        <g data-part="bottom">
          <path
            data-fill="solid"
            d="M15.79 17.15H5.67C4.44 17.15 3.77 17.84 3.77 18.93S4.44 20.71 5.67 20.71H15.79C16.35 20.71 16.54 20.52 16.07 20.09C15.22 19.31 15.22 18.55 16.07 17.77C16.54 17.34 16.35 17.15 15.79 17.15Z"
          />
          <path data-fill="cutout" d="M7.89 18.19V19.66" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
