import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Save. */
export function SaveIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="save">
      <g data-part="disk">
        <path
          data-fill="solid"
          d="M3 8.3C3 4.33 4.33 3 8.3 3H13.74C15.59 3 16.28 3.23 17.57 4.52L19.48 6.43C20.77 7.72 21 8.41 21 10.26V15.7C21 19.67 19.67 21 15.7 21H8.3C4.33 21 3 19.67 3 15.7Z"
        />
        <path
          data-part="tab"
          strokeLinecap="square"
          data-fill="cutout"
          d="M8.28 3V5.84C8.28 7.58 8.9 8.2 10.64 8.2H12.06C13.8 8.2 14.42 7.58 14.42 5.84V3"
        />
        <g data-window="">
          <path
            data-part="label"
            data-fill="hole"
            d="M6.96 14.58C6.96 12.86 7.52 12.3 9.24 12.3H14.76C16.48 12.3 17.04 12.86 17.04 14.58V15.62C17.04 17.34 16.48 17.9 14.76 17.9H9.24C7.52 17.9 6.96 17.34 6.96 15.62Z"
          />
        </g>
        <path
          data-part="saved"
          opacity="0"
          data-fill="cutout"
          d="M7.8 14.35L10.15 16.7Q10.87 17.42 11.59 16.7L16.56 11.73"
        />
      </g>
    </AnimatedIcon>
  );
}
